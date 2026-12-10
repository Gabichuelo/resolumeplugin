#!/usr/bin/env bash
# ==============================================================================
# INSTALADOR Y ACTUALIZADOR RÁPIDO: GRANDDAS DMX512 + CAJA USB HAHAN SL04 (4 XLR)
# Descarga la rama 'luces', configura la IP Art-Net 2.0.0.10/8 (broadcast 2.255.255.255)
# EXCLUSIVAMENTE en adaptadores USB (nunca en eno1), desactiva servicios antiguos
# duplicados, activa granddas-luces.service y crea el acceso directo en Escritorio.
# ==============================================================================

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REAL_USER="${SUDO_USER:-$(logname 2>/dev/null || echo "")}"
if [ -z "$REAL_USER" ] || [ "$REAL_USER" = "root" ]; then
  REAL_USER="$(ls -1 /home 2>/dev/null | head -n 1)"
fi
REAL_USER="${REAL_USER:-aether}"
USER_HOME="$(eval echo "~$REAL_USER")"

LUCES_DIR="/opt/planecreator"
REPO_URL="https://github.com/Gabichuelo/resolumeplugin.git"

echo "===================================================================="
echo "  💡 INSTALANDO / ACTUALIZANDO GRANDDAS DMX512 + HAHAN SL04 (4-XLR)"
echo "===================================================================="

mkdir -p "$LUCES_DIR"
git config --global --add safe.directory "*" 2>/dev/null || true

# Proteger todos los shows guardados localmente, ultimo_show y PIN antes de actualizar desde GitHub
SHOWS_BKP=""
if [ -d "$LUCES_DIR/shows" ]; then
  SHOWS_BKP="/tmp/granddas_shows_bkp_$$"
  rm -rf "$SHOWS_BKP"
  mkdir -p "$SHOWS_BKP"
  cp -a "$LUCES_DIR/shows/." "$SHOWS_BKP/" 2>/dev/null || true
fi

for attempt in 1 2 3; do
  if [ -d "$LUCES_DIR/.git" ]; then
    cd "$LUCES_DIR"
    git -c safe.directory="*" remote set-url origin "$REPO_URL" || true
    if git -c safe.directory="*" fetch -4 --force origin luces || git -c safe.directory="*" fetch --force origin luces; then
      git -c safe.directory="*" reset --hard origin/luces
      git -c safe.directory="*" clean -fd
      break
    fi
  else
    rm -rf "$LUCES_DIR"
    if git clone -4 -b luces --single-branch "$REPO_URL" "$LUCES_DIR" || git clone -b luces --single-branch "$REPO_URL" "$LUCES_DIR"; then
      break
    fi
  fi
  echo "⏳ Esperando red para reintentar descarga de GrandDas Luces ($attempt/3)..."
  sleep 4
done

# Restaurar shows locales, backups y PIN del usuario (sin perder shows nuevos de GitHub)
mkdir -p "$LUCES_DIR/shows"
if [ -n "$SHOWS_BKP" ] && [ -d "$SHOWS_BKP" ]; then
  cp -a "$SHOWS_BKP/." "$LUCES_DIR/shows/" 2>/dev/null || true
  rm -rf "$SHOWS_BKP"
fi

# Asegurar PIN 1234 para el mando móvil de luces si no existía uno previo
if [ ! -f "$LUCES_DIR/shows/remote_pin.txt" ]; then
  echo "1234" > "$LUCES_DIR/shows/remote_pin.txt"
fi
chown -R "$REAL_USER:$REAL_USER" "$LUCES_DIR" 2>/dev/null || true

# Driver DKMS específico para la caja Hahan SL04 (USB 2024:1029) en kernels Linux 6.x/7.0+
# Evita el rechazo "bad CDC descriptors" de cdc_ether por bmCapabilities=0x02
if [ -f "$SCRIPT_DIR/drivers/hahan-sl04/hahan_sl04_rndis.c" ]; then
  echo "🔧 Verificando driver USB kernel para Hahan SL04 (2024:1029)..."
  HAHAN_VER="1.0"
  HAHAN_SRC="/usr/src/hahan-sl04-$HAHAN_VER"
  HAHAN_KVER="$(uname -r)"
  NEED_DKMS_BUILD=0
  if ! find "/lib/modules/$HAHAN_KVER" -name 'hahan_sl04_rndis.ko*' 2>/dev/null | grep -q .; then
    NEED_DKMS_BUILD=1
  elif [ ! -d "$HAHAN_SRC" ] || ! diff -q "$SCRIPT_DIR/drivers/hahan-sl04/hahan_sl04_rndis.c" "$HAHAN_SRC/hahan_sl04_rndis.c" >/dev/null 2>&1; then
    NEED_DKMS_BUILD=1
  fi
  if [ "$NEED_DKMS_BUILD" = "1" ]; then
    if ! command -v dkms >/dev/null 2>&1 || [ ! -d "/lib/modules/$HAHAN_KVER/build" ]; then
      apt-get update -qq 2>/dev/null || true
      apt-get install -y dkms build-essential "linux-headers-$HAHAN_KVER" 2>/dev/null || true
    fi
    rm -rf "$HAHAN_SRC"
    mkdir -p "$HAHAN_SRC"
    cp -a "$SCRIPT_DIR/drivers/hahan-sl04/." "$HAHAN_SRC/"
    dkms remove -m hahan-sl04 -v "$HAHAN_VER" --all >/dev/null 2>&1 || true
    if dkms add -m hahan-sl04 -v "$HAHAN_VER" && dkms build -m hahan-sl04 -v "$HAHAN_VER" && dkms install -m hahan-sl04 -v "$HAHAN_VER"; then
      depmod -a "$HAHAN_KVER" 2>/dev/null || true
      echo "✅ Driver hahan_sl04_rndis DKMS instalado para $HAHAN_KVER."
    else
      echo "⚠️  No se pudo compilar hahan_sl04_rndis DKMS (revisa linux-headers-$HAHAN_KVER); la consola web seguirá arrancando."
    fi
  fi
  mkdir -p /etc/modules-load.d
  echo "hahan_sl04_rndis" > /etc/modules-load.d/hahan-sl04.conf
  modprobe hahan_sl04_rndis 2>/dev/null || true
fi

# Quitar IP 2.0.0.x de eno1 si estaba fijada, para que jamás robe tráfico ni bloquee Internet DHCP
for eth_pci in eno1 eno0 enp1s0 enp2s0 enp3s0 eth0; do
  ip addr del 2.0.0.10/8 dev "$eth_pci" 2>/dev/null || true
  ip addr del 2.0.0.1/24 dev "$eth_pci" 2>/dev/null || true
done
rm -f /etc/udev/rules.d/99-hahan-sl04-usb.rules /etc/NetworkManager/dispatcher.d/99-sl04-usb-dmx /etc/NetworkManager/dispatcher.d/99-hahan-sl04 2>/dev/null || true

# Evitar que NetworkManager quite o pise la IP 2.0.0.10/8 SOLO en la interfaz USB SL04 (nunca en USB tethering del móvil)
mkdir -p /etc/NetworkManager/conf.d
cat > /etc/NetworkManager/conf.d/99-hahan-sl04-unmanaged.conf << 'EOF'
[keyfile]
unmanaged-device=interface-name:enx001326*;interface-name:enx00152a*

[device-hahan-sl04]
match-device=driver:hahan_sl04_rndis
managed=0
EOF

# Script oficial USB-ONLY para la caja Hahan SL04 (2.0.0.10/8 -> 2.0.0.44, broadcast 2.255.255.255)
# NUNCA toca eno1 ni adaptadores USB tethering del móvil (rndis_host, cdc_ether, ipheth, etc.)
cat > /usr/local/bin/sl04-usb-net.sh << 'EOF'
#!/usr/bin/env bash
ip addr del 2.0.0.10/8 dev eno1 2>/dev/null || true
for devpath in /sys/class/net/*; do
  iface="$(basename "$devpath")"
  case "$iface" in
    lo|wl*|wlan*|docker*|veth*|br*|eno*) continue ;;
  esac
  mac="$(cat "$devpath/address" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  drv="$(basename "$(readlink -f "$devpath/device/driver" 2>/dev/null || true)" 2>/dev/null || true)"
  vid="$(cat "$devpath/device/../idVendor" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  pid="$(cat "$devpath/device/../idProduct" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  if [[ "$mac" == 00:13:26* ]] || [[ "$mac" == 00:15:2a* ]] || [[ "$drv" == "hahan_sl04_rndis" ]] || { [[ "$vid" == "2024" ]] && [[ "$pid" == "1029" ]]; }; then
    nmcli device set "$iface" managed no 2>/dev/null || true
    ip link set "$iface" up 2>/dev/null || true
    ip addr del 2.0.0.1/24 dev "$iface" 2>/dev/null || true
    if ! ip -4 addr show dev "$iface" | grep -q "2.0.0.10"; then
      ip addr add 2.0.0.10/8 broadcast 2.255.255.255 dev "$iface" 2>/dev/null || true
    fi
  fi
done
EOF
chmod +x /usr/local/bin/sl04-usb-net.sh
cp -f /usr/local/bin/sl04-usb-net.sh /usr/local/bin/granddas-hahan-ip.sh 2>/dev/null || true

if [ -f "$SCRIPT_DIR/scripts/aether-usb-tether.sh" ]; then
  cp -f "$SCRIPT_DIR/scripts/aether-usb-tether.sh" /usr/local/bin/aether-usb-tether.sh
  chmod +x /usr/local/bin/aether-usb-tether.sh
fi

# Regla udev EXCLUSIVA para la caja Hahan SL04 (driver hahan_sl04_rndis, VID:PID 2024:1029 o MAC 00:13:26 / 00:15:2a)
cat > /etc/udev/rules.d/99-granddas-hahan.rules << 'EOF'
ACTION=="add", SUBSYSTEM=="usb", ATTR{idVendor}=="2024", ATTR{idProduct}=="1029", RUN+="/sbin/modprobe hahan_sl04_rndis"
ACTION=="add", SUBSYSTEM=="net", DRIVERS=="hahan_sl04_rndis", RUN+="/usr/local/bin/sl04-usb-net.sh"
ACTION=="add", SUBSYSTEM=="net", ATTRS{idVendor}=="2024", ATTRS{idProduct}=="1029", RUN+="/usr/local/bin/sl04-usb-net.sh"
ACTION=="add", SUBSYSTEM=="net", ATTR{address}=="00:13:26:*", RUN+="/usr/local/bin/sl04-usb-net.sh"
ACTION=="add", SUBSYSTEM=="net", ATTR{address}=="00:15:2a:*", RUN+="/usr/local/bin/sl04-usb-net.sh"
EOF

# Regla udev para activar DHCP en USB tethering del móvil (Android / Honor / iPhone) sin cortar AETHER-HOTSPOT
cat > /etc/udev/rules.d/99-aether-usb-tether.rules << 'EOF'
ACTION=="add", SUBSYSTEM=="net", ENV{ID_BUS}=="usb", DRIVERS=="rndis_host|cdc_ether|cdc_ncm|huawei_cdc_ncm|cdc_eem|ipheth|cdc_mbim|qmi_wwan", RUN+="/usr/local/bin/aether-usb-tether.sh --up %k"
EOF

if [ -f "$SCRIPT_DIR/scripts/disable-usb-popups.sh" ]; then
  cp -f "$SCRIPT_DIR/scripts/disable-usb-popups.sh" /usr/local/bin/aether-disable-usb-popups.sh
  chmod +x /usr/local/bin/aether-disable-usb-popups.sh
  bash "$SCRIPT_DIR/scripts/disable-usb-popups.sh" || true
fi

nmcli general reload 2>/dev/null || true
udevadm control --reload-rules 2>/dev/null || true
udevadm trigger --attr-match=idVendor=2024 --attr-match=idProduct=1029 2>/dev/null || true
sleep 1
/usr/local/bin/sl04-usb-net.sh || true

# Desactivar TODOS los servicios antiguos que puedan chocar en los puertos 3000 / 3031 / 5175 / 6454
for old_svc in planecreator.service planecreator-dmx.service granddas-dmx.service; do
  systemctl stop "$old_svc" 2>/dev/null || true
  systemctl disable "$old_svc" 2>/dev/null || true
  rm -f "/etc/systemd/system/$old_svc" 2>/dev/null || true
done

NODE_BIN="$(command -v node || command -v nodejs || echo /usr/bin/node)"
cat > /etc/systemd/system/granddas-luces.service <<EOF
[Unit]
Description=GrandDas DMX512 Studio + Hahan SL04 4-XLR Server
After=network.target

[Service]
Type=simple
User=$REAL_USER
WorkingDirectory=$LUCES_DIR
Environment=NODE_ENV=production
Environment=PORT=3031
ExecStartPre=-/usr/bin/sudo -n /usr/local/bin/sl04-usb-net.sh
ExecStart=$NODE_BIN $LUCES_DIR/server-dmx.js
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable granddas-luces.service
systemctl restart granddas-luces.service

# Crear comando rápido en /usr/local/bin/actualizar-luces-sl04
cat > /usr/local/bin/actualizar-luces-sl04 <<EOF
#!/usr/bin/env bash
sudo bash "$USER_HOME/resolumeplugin/instalar-luces-sl04.sh"
EOF
chmod +x /usr/local/bin/actualizar-luces-sl04

# Crear acceso directo limpio en el Escritorio para abrir la consola de Luces GrandDas SL04 (puerto 5175)
for ddir in "$USER_HOME/Escritorio" "$USER_HOME/Desktop"; do
  if [ -d "$ddir" ]; then
    rm -f "$ddir/PlaneCreator-SL04-Luces.desktop" 2>/dev/null || true
    cat > "$ddir/GrandDas-Luces-SL04.desktop" <<EOF
[Desktop Entry]
Version=1.0
Type=Application
Name=GrandDas Luces DMX + SL04
Comment=Consola de Iluminación DMX512 + Hahan SL04 4-XLR
Exec=xdg-open http://localhost:5175
Icon=utilities-terminal
Terminal=false
Categories=AudioVideo;
EOF
    chmod +x "$ddir/GrandDas-Luces-SL04.desktop"
    chown "$REAL_USER:$REAL_USER" "$ddir/GrandDas-Luces-SL04.desktop" 2>/dev/null || true
  fi
done

sleep 1
LAN_IP="$(hostname -I 2>/dev/null | awk '{print $1}')"
echo "Estado del servicio granddas-luces.service: $(systemctl is-active granddas-luces.service)"
echo "✅ ¡GrandDas DMX512 + SL04 listo!"
echo "   💻 Consola PC:   http://${LAN_IP:-localhost}:5175"
echo "   📱 Mando Móvil:  http://${LAN_IP:-localhost}:5175/?remote=1&pin=1234"
