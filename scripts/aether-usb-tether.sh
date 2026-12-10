#!/usr/bin/env bash
# ==============================================================================
# AETHER-VJ // Internet temporal por Cable USB desde el Móvil (Android / iPhone)
# Activa DHCP únicamente en el adaptador USB del teléfono, SIN tocar:
#   - Hahan SL04 Art-Net USB (2024:1029 / MAC 00:13:26* / 00:15:2a* / hahan_sl04_rndis)
#   - Ethernet interno (eno1)
#   - Wi-Fi Hotspot (AETHER-HOTSPOT / AETHER-VJ en 10.42.0.1)
#
# Uso:
#   sudo bash scripts/aether-usb-tether.sh --up [interfaz]
#   sudo bash scripts/aether-usb-tether.sh --status
# ==============================================================================

set -u

CON_NAME="USB-Tether-Auto"
MODE="status"
TARGET_IFACE=""

for arg in "$@"; do
  case "$arg" in
    --up) MODE="up" ;;
    --status) MODE="status" ;;
    -*) ;;
    *)
      if [ -z "$TARGET_IFACE" ]; then
        TARGET_IFACE="$arg"
      fi
      ;;
  esac
done

read_iface_meta() {
  local devpath="$1"
  local raw_drv=""
  IF_MAC="$(cat "$devpath/address" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  raw_drv="$(readlink -f "$devpath/device/driver" 2>/dev/null || true)"
  IF_DRV="$(basename "$raw_drv" 2>/dev/null || true)"
  IF_VID="$(cat "$devpath/device/../idVendor" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  IF_PID="$(cat "$devpath/device/../idProduct" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  if [ -z "$IF_VID" ]; then
    IF_VID="$(cat "$devpath/device/../../idVendor" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
    IF_PID="$(cat "$devpath/device/../../idProduct" 2>/dev/null | tr '[:upper:]' '[:lower:]' || true)"
  fi
}

is_hahan_sl04() {
  local devpath="$1"
  local iface="$2"
  read_iface_meta "$devpath"
  if [ "$IF_DRV" = "hahan_sl04_rndis" ]; then
    return 0
  fi
  if [ "$IF_VID" = "2024" ] && [ "$IF_PID" = "1029" ]; then
    return 0
  fi
  case "$IF_MAC" in
    00:13:26:*|00:15:2a:*) return 0 ;;
  esac
  case "$iface" in
    enx001326*|enx00152a*) return 0 ;;
  esac
  return 1
}

is_usb_tether_iface() {
  local devpath="$1"
  local iface="$2"
  case "$iface" in
    lo|wl*|wlan*|docker*|veth*|br*|eno*) return 1 ;;
  esac
  if is_hahan_sl04 "$devpath" "$iface"; then
    return 1
  fi
  case "$IF_DRV" in
    rndis_host|cdc_ether|cdc_ncm|huawei_cdc_ncm|cdc_eem|ipheth|cdc_mbim|qmi_wwan) return 0 ;;
  esac
  case "$iface" in
    usb*) return 0 ;;
  esac
  local bus_path="" iface_type=""
  bus_path="$(readlink -f "$devpath/device" 2>/dev/null || true)"
  iface_type="$(cat "$devpath/type" 2>/dev/null || true)"
  if [[ "$bus_path" == *"/usb"* ]] && [ "$iface_type" = "1" ]; then
    return 0
  fi
  return 1
}

ensure_usb_tether_profile() {
  command -v nmcli >/dev/null 2>&1 || return 0
  if ! nmcli -t -f NAME connection show 2>/dev/null | grep -Fxq "$CON_NAME"; then
    nmcli connection add type ethernet ifname "*" con-name "$CON_NAME" \
      ipv4.method auto ipv4.route-metric 150 ipv6.method ignore \
      connection.autoconnect no >/dev/null 2>&1 || true
  fi
  nmcli connection modify "$CON_NAME" \
    connection.interface-name "" \
    connection.autoconnect no \
    ipv4.method auto \
    ipv4.route-metric 150 \
    ipv6.method ignore >/dev/null 2>&1 || true
}

activate_tether_iface() {
  local iface="$1"
  # Si alguna regla antigua puso 2.0.0.10/8 por error en el móvil USB, retirarla
  ip addr del 2.0.0.10/8 dev "$iface" 2>/dev/null || true
  ip addr del 2.0.0.1/24 dev "$iface" 2>/dev/null || true
  nmcli device set "$iface" managed yes >/dev/null 2>&1 || true
  ip link set "$iface" up >/dev/null 2>&1 || true

  local cur_ip nm_state
  cur_ip="$(ip -4 -o addr show dev "$iface" 2>/dev/null | awk '{print $4}' | head -n 1 || true)"
  nm_state="$(nmcli -g GENERAL.STATE device show "$iface" 2>/dev/null | head -n 1 || true)"
  if [ -z "$cur_ip" ] || [ "${nm_state%% *}" != "100" ]; then
    nmcli --wait 12 connection up "$CON_NAME" ifname "$iface" >/dev/null 2>&1 || true
  fi
}

do_up() {
  ensure_usb_tether_profile
  local devpath iface found=0
  for sr in /dev/sr*; do
    [ -e "$sr" ] && umount "$sr" 2>/dev/null || true
  done
  if command -v xdotool >/dev/null 2>&1 && pgrep -f -- "--kiosk" >/dev/null 2>&1; then
    for wid in $(DISPLAY=:0 xdotool search --onlyvisible --name "Honor|HiSuite|HiLink" 2>/dev/null || true); do
      DISPLAY=:0 xdotool windowclose "$wid" 2>/dev/null || DISPLAY=:0 xdotool windowminimize "$wid" 2>/dev/null || true
    done
    DISPLAY=:0 xdotool search --onlyvisible --class "google-chrome|chromium" windowactivate windowraise 2>/dev/null || true
  fi
  for devpath in /sys/class/net/*; do
    [ -e "$devpath" ] || continue
    iface="$(basename "$devpath")"
    if [ -n "$TARGET_IFACE" ] && [ "$iface" != "$TARGET_IFACE" ]; then
      continue
    fi
    if is_usb_tether_iface "$devpath" "$iface"; then
      found=1
      activate_tether_iface "$iface"
    fi
  done
  return 0
}

do_up

if [ "$MODE" = "up" ]; then
  exit 0
fi

echo "===================================================================="
echo "  📱 ESTADO DE INTERNET USB MÓVIL + RED AETHER-VJ"
echo "===================================================================="

TETHER_COUNT=0
for devpath in /sys/class/net/*; do
  [ -e "$devpath" ] || continue
  iface="$(basename "$devpath")"
  if is_usb_tether_iface "$devpath" "$iface"; then
    TETHER_COUNT=$((TETHER_COUNT + 1))
    read_iface_meta "$devpath"
    t_ip="$(ip -4 -o addr show dev "$iface" 2>/dev/null | awk '{print $4}' | head -n 1 || true)"
    t_gw="$(ip -4 route show default dev "$iface" 2>/dev/null | awk '{print $3}' | head -n 1 || true)"
    echo "  ✅ Móvil USB detectado: $iface (driver: ${IF_DRV:-desconocido})"
    echo "     IP DHCP asignada:   ${t_ip:-sin IP todavía (reintenta en 3s)}"
    echo "     Puerta de enlace:   ${t_gw:-pendiente}"
  fi
done

if [ "$TETHER_COUNT" -eq 0 ]; then
  echo "  ⚠️  No se detecta ningún móvil compartiendo Internet por USB."
  echo "     • Android: conecta el cable USB y activa 'Anclaje a red por USB'"
  echo "       (o 'Compartir conexión por USB' en Ajustes -> Zona Wi-Fi / Red)."
  echo "     • iPhone: conecta el cable USB, activa 'Compartir Internet'"
  echo "       y pulsa 'Confiar' en este equipo si aparece el aviso."
fi

echo "--------------------------------------------------------------------"
HS_STATE="inactivo"
HS_IP=""
if nmcli -t -f NAME connection show --active 2>/dev/null | grep -Fxq "AETHER-HOTSPOT"; then
  HS_STATE="ACTIVO (sin cortes)"
fi
HS_IFACE="$(nmcli -t -f DEVICE,TYPE device 2>/dev/null | awk -F: '$2=="wifi"{print $1; exit}' || true)"
if [ -n "$HS_IFACE" ]; then
  HS_IP="$(ip -4 -o addr show dev "$HS_IFACE" 2>/dev/null | awk '{print $4}' | head -n 1 || true)"
fi
echo "  📡 Hotspot AETHER-VJ:  $HS_STATE (${HS_IFACE:-sin antena}${HS_IP:+ -> $HS_IP})"

SL04_INFO=""
for devpath in /sys/class/net/*; do
  [ -e "$devpath" ] || continue
  iface="$(basename "$devpath")"
  if is_hahan_sl04 "$devpath" "$iface"; then
    sl_ip="$(ip -4 -o addr show dev "$iface" 2>/dev/null | awk '{print $4}' | head -n 1 || true)"
    SL04_INFO="$iface (${sl_ip:-sin IP 2.0.0.10})"
    break
  fi
done
echo "  💡 Caja DMX SL04:      ${SL04_INFO:-no conectada actualmente}"

ENO_IP="$(ip -4 -o addr show dev eno1 2>/dev/null | awk '{print $4}' | head -n 1 || true)"
echo "  🔌 Ethernet eno1:      ${ENO_IP:-sin cable}"

echo "--------------------------------------------------------------------"
NET_LINE=""
if command -v curl >/dev/null 2>&1; then
  NET_LINE="$(curl -4sI --max-time 5 https://github.com 2>/dev/null | head -n 1 | tr -d '\r' || true)"
fi
if [ -n "$NET_LINE" ]; then
  echo "  🌐 Prueba Internet:    ✅ CONECTADO ($NET_LINE)"
elif ping -c 1 -W 3 1.1.1.1 >/dev/null 2>&1; then
  echo "  🌐 Prueba Internet:    ⚠️  Hay ping a 1.1.1.1 (revisando DNS...)"
else
  echo "  🌐 Prueba Internet:    ❌ Sin salida a Internet en este momento"
fi
echo "===================================================================="
