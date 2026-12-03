// SPDX-License-Identifier: GPL-2.0-or-later
/*
 * Hahan's Super Lighting SL04 Box (USB 2024:1029) RNDIS driver
 *
 * The SL04 Box announces a Microsoft RNDIS interface (2/2/ff) paired with a
 * CDC-ACM functional descriptor whose bmCapabilities=0x02 causes Linux
 * usbnet_generic_cdc_bind() to reject it with "bad CDC descriptors".
 * This minimal driver binds directly to VID 0x2024 / PID 0x1029 and reuses
 * kernel usbnet + rndis_host helpers without altering stock kernel modules.
 */

#include <linux/module.h>
#include <linux/netdevice.h>
#include <linux/etherdevice.h>
#include <linux/usb.h>
#include <linux/usb/cdc.h>
#include <linux/usb/usbnet.h>
#include <linux/usb/rndis_host.h>
#include <linux/slab.h>

#define HAHAN_VID 0x2024
#define HAHAN_PID 0x1029

static int hahan_rndis_bind(struct usbnet *dev, struct usb_interface *intf)
{
	struct cdc_state *info = (void *)&dev->data;
	struct usb_interface *data_intf;
	struct usb_driver *driver = driver_of(intf);
	union {
		void *buf;
		struct rndis_msg_hdr *hdr;
		struct rndis_init *init;
		struct rndis_init_c *init_c;
		struct rndis_query *get;
		struct rndis_query_c *get_c;
		struct rndis_set *set;
		struct rndis_set_c *set_c;
	} u;
	int retval;
	u32 phym = 0;

	BUILD_BUG_ON(sizeof(*info) > sizeof(dev->data));

	data_intf = usb_ifnum_to_if(dev->udev, 1);
	if (!data_intf || data_intf == intf) {
		dev_err(&intf->dev, "Hahan SL04: missing CDC data interface 1\n");
		return -ENODEV;
	}

	retval = usb_driver_claim_interface(driver, data_intf, dev);
	if (retval < 0) {
		dev_err(&intf->dev, "Hahan SL04: cannot claim data interface (%d)\n", retval);
		return retval;
	}

	info->control = intf;
	info->data = data_intf;

	retval = usbnet_get_endpoints(dev, data_intf);
	if (retval < 0) {
		dev_err(&intf->dev, "Hahan SL04: get_endpoints failed (%d)\n", retval);
		goto err_release;
	}

	dev->status = NULL;
	if (intf->cur_altsetting->desc.bNumEndpoints >= 1) {
		struct usb_host_endpoint *ep = &intf->cur_altsetting->endpoint[0];
		if (usb_endpoint_is_int_in(&ep->desc))
			dev->status = ep;
	}

	dev->net->hard_header_len += sizeof(struct rndis_data_hdr);
	dev->hard_mtu = dev->net->mtu + dev->net->hard_header_len;
	dev->rx_urb_size = dev->hard_mtu;

	u.buf = kzalloc(CONTROL_BUFFER_SIZE, GFP_KERNEL);
	if (!u.buf) {
		retval = -ENOMEM;
		goto err_release;
	}

	/* 1) RNDIS_MSG_INIT */
	u.init->msg_type = cpu_to_le32(RNDIS_MSG_INIT);
	u.init->msg_len = cpu_to_le32(sizeof(*u.init));
	u.init->major_version = cpu_to_le32(RNDIS_MAJOR_VERSION);
	u.init->minor_version = cpu_to_le32(RNDIS_MINOR_VERSION);
	u.init->max_transfer_size = cpu_to_le32(8192);

	retval = rndis_command(dev, u.hdr, CONTROL_BUFFER_SIZE);
	if (retval < 0) {
		dev_err(&intf->dev, "Hahan SL04: RNDIS_MSG_INIT failed (%d)\n", retval);
		goto err_free;
	}

	if (le32_to_cpu(u.init_c->msg_len) >= sizeof(*u.init_c)) {
		u32 max_tx = le32_to_cpu(u.init_c->max_transfer_size);
		if (max_tx >= dev->hard_mtu)
			dev->rx_urb_size = min_t(u32, max_tx, 16384);
	}

	/* 2) Optional physical medium query (matches stock rndis_host check) */
	memset(u.buf, 0, CONTROL_BUFFER_SIZE);
	u.get->msg_type = cpu_to_le32(RNDIS_MSG_QUERY);
	u.get->msg_len = cpu_to_le32(sizeof(*u.get));
	u.get->oid = cpu_to_le32(RNDIS_OID_GEN_PHYSICAL_MEDIUM);
	u.get->offset = cpu_to_le32(sizeof(*u.get) - 8);
	if (rndis_command(dev, u.hdr, CONTROL_BUFFER_SIZE) == 0 &&
	    le32_to_cpu(u.get_c->len) >= sizeof(__le32)) {
		u32 off = 8 + le32_to_cpu(u.get_c->offset);
		if (off <= CONTROL_BUFFER_SIZE - sizeof(__le32))
			phym = le32_to_cpup((__le32 *)((u8 *)u.buf + off));
	}

	/* 3) Permanent Ethernet MAC query */
	memset(u.buf, 0, CONTROL_BUFFER_SIZE);
	u.get->msg_type = cpu_to_le32(RNDIS_MSG_QUERY);
	u.get->msg_len = cpu_to_le32(sizeof(*u.get));
	u.get->oid = cpu_to_le32(RNDIS_OID_802_3_PERMANENT_ADDRESS);
	u.get->offset = cpu_to_le32(sizeof(*u.get) - 8);

	retval = rndis_command(dev, u.hdr, CONTROL_BUFFER_SIZE);
	if (retval == 0 && le32_to_cpu(u.get_c->len) >= ETH_ALEN) {
		u32 off = 8 + le32_to_cpu(u.get_c->offset);
		if (off <= CONTROL_BUFFER_SIZE - ETH_ALEN &&
		    is_valid_ether_addr((u8 *)u.buf + off)) {
			eth_hw_addr_set(dev->net, (u8 *)u.buf + off);
		} else {
			eth_hw_addr_random(dev->net);
		}
	} else {
		eth_hw_addr_random(dev->net);
	}

	/* 4) Enable packet filter so Art-Net broadcast/unicast frames flow */
	memset(u.buf, 0, CONTROL_BUFFER_SIZE);
	u.set->msg_type = cpu_to_le32(RNDIS_MSG_SET);
	u.set->msg_len = cpu_to_le32(sizeof(*u.set) + sizeof(__le32));
	u.set->oid = cpu_to_le32(RNDIS_OID_GEN_CURRENT_PACKET_FILTER);
	u.set->len = cpu_to_le32(sizeof(__le32));
	u.set->offset = cpu_to_le32(sizeof(*u.set) - 8);
	*(__le32 *)((u8 *)u.buf + sizeof(*u.set)) = cpu_to_le32(RNDIS_DEFAULT_FILTER);

	retval = rndis_command(dev, u.hdr, CONTROL_BUFFER_SIZE);
	if (retval < 0) {
		dev_err(&intf->dev, "Hahan SL04: set packet filter failed (%d)\n", retval);
		goto err_halt;
	}

	kfree(u.buf);
	netif_carrier_on(dev->net);
	dev_info(&intf->dev, "Hahan SL04 Box ready (MAC %pM, phym %u)\n",
		 dev->net->dev_addr, phym);
	return 0;

err_halt:
	memset(u.buf, 0, sizeof(struct rndis_halt));
	u.hdr->msg_type = cpu_to_le32(RNDIS_MSG_HALT);
	u.hdr->msg_len = cpu_to_le32(sizeof(struct rndis_halt));
	rndis_command(dev, u.hdr, CONTROL_BUFFER_SIZE);
err_free:
	kfree(u.buf);
err_release:
	info->control = NULL;
	info->data = NULL;
	usb_set_intfdata(data_intf, NULL);
	usb_driver_release_interface(driver, data_intf);
	return retval;
}

static const struct driver_info hahan_rndis_info = {
	.description = "Hahan Super Light Box SL04 (RNDIS)",
	.flags       = FLAG_ETHER | FLAG_POINTTOPOINT | FLAG_FRAMING_RN | FLAG_NO_SETINT,
	.bind        = hahan_rndis_bind,
	.unbind      = rndis_unbind,
	.status      = rndis_status,
	.rx_fixup   = rndis_rx_fixup,
	.tx_fixup   = rndis_tx_fixup,
};

static const struct usb_device_id hahan_products[] = {
	{
		USB_DEVICE_AND_INTERFACE_INFO(HAHAN_VID, HAHAN_PID,
					      USB_CLASS_COMM,
					      USB_CDC_SUBCLASS_ACM,
					      0xff),
		.driver_info = (unsigned long)&hahan_rndis_info,
	},
	{ }
};
MODULE_DEVICE_TABLE(usb, hahan_products);

static struct usb_driver hahan_sl04_driver = {
	.name                     = "hahan_sl04_rndis",
	.id_table                 = hahan_products,
	.probe                    = usbnet_probe,
	.disconnect               = usbnet_disconnect,
	.suspend                  = usbnet_suspend,
	.resume                   = usbnet_resume,
	.disable_hub_initiated_lpm = 1,
};

module_usb_driver(hahan_sl04_driver);

MODULE_AUTHOR("AETHER-VJ");
MODULE_DESCRIPTION("USB RNDIS driver for Hahan Super Light Box SL04 (2024:1029)");
MODULE_LICENSE("GPL");
MODULE_SOFTDEP("pre: rndis_host");
