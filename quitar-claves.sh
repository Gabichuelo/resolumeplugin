#!/usr/bin/env bash
# ==============================================================================
# AETHER-VJ + GRANDDAS LUCES:
# 1) Quita TODAS las contraseñas (arranque de Ubuntu, llavero de Chrome/AETHER,
#    ventanas emergentes de red/sistema y sudo).
# 2) Deja el SSD listo como "Disco Maestro" para clonar a otros Mini-PCs.
#
# Uso (1 sola línea):
#   sudo bash ~/resolumeplugin/quitar-claves.sh
# ==============================================================================

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REAL_USER="${SUDO_USER:-$(logname 2>/dev/null || echo "")}"
if [ -z "$REAL_USER" ] || [ "$REAL_USER" = "root" ]; then
  REAL_USER="$(ls -1 /home 2>/dev/null | head -n 1)"
fi
REAL_USER="${REAL_USER:-root}"
USER_HOME="$(eval echo "~$REAL_USER")"

echo "===================================================================="
echo "  🔓 QUITANDO CONTRASEÑAS Y PREPARANDO SSD MAESTRO PARA CLONAR"
echo "  👤 Usuario del Mini-PC: $REAL_USER ($USER_HOME)"
echo "===================================================================="

# 1. Sudo sin contraseña nunca más
echo "[1/6] Activando permisos sudo sin contraseña para $REAL_USER..."
mkdir -p /etc/sudoers.d
cat > /etc/sudoers.d/90-aether-nopasswd <<EOF
$REAL_USER ALL=(ALL) NOPASSWD: ALL
EOF
chmod 0440 /etc/sudoers.d/90-aether-nopasswd

# 2. Auto-Login en Ubuntu (GDM3 y LightDM) para que NO pida clave al encender
echo "[2/6] Configurando inicio de sesión automático en Ubuntu..."
groupadd -f nopasswdlogin 2>/dev/null || true
usermod -aG nopasswdlogin,adm,dialout,cdrom,sudo,audio,dip,video,plugdev,netdev "$REAL_USER" 2>/dev/null || true

# Ubuntu Desktop estándar (GDM3)
if [ -d /etc/gdm3 ]; then
  cat > /etc/gdm3/custom.conf <<EOF
# GDM configuration storage - AETHER-VJ Auto-Login
[daemon]
AutomaticLoginEnable=true
AutomaticLogin=$REAL_USER
WaylandEnable=false

[security]

[xdmcp]

[chooser]

[debug]
EOF
fi

# Si usa LightDM (Xubuntu / XFCE / Debian / Mint)
if [ -d /etc/lightdm ] || [ -d /usr/share/lightdm ]; then
  command -v xdotool >/dev/null 2>&1 || DEBIAN_FRONTEND=noninteractive apt-get -o DPkg::Lock::Timeout=60 install -y xdotool 2>/dev/null || true
  mkdir -p /etc/lightdm/lightdm.conf.d
  mkdir -p /usr/share/lightdm/lightdm.conf.d
  rm -f /etc/lightdm/lightdm.conf.d/50-aether-autologin.conf 2>/dev/null || true

  # Crear script auto-pulsador del botón azul "Iniciar sesión" por si LightDM muestra el greeter en algún arranque rápido NVMe
  cat > /usr/local/bin/aether-greeter-autoclick.sh <<'EOF'
#!/usr/bin/env bash
xubuntu-numlockx 2>/dev/null || true
(
  for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
    sleep 1
    if pgrep -f '/[l]ightdm-gtk-greeter' >/dev/null 2>&1 && ! pgrep -x xfwm4 >/dev/null 2>&1 && ! pgrep -x gnome-shell >/dev/null 2>&1; then
      DISPLAY="${DISPLAY:-:0}" xdotool key Return 2>/dev/null || true
      python3 -c '
import fcntl, os, struct, time
try:
  fd = os.open("/dev/uinput", os.O_WRONLY | os.O_NONBLOCK)
  fcntl.ioctl(fd, 0x40045564, 1)
  fcntl.ioctl(fd, 0x40045565, 28)
  os.write(fd, struct.pack("80sHHHHi", b"aether-kbd", 3, 1, 1, 1, 0) + b"\x00"*(1116-92))
  fcntl.ioctl(fd, 0x5501)
  time.sleep(0.1)
  now = int(time.time())
  os.write(fd, struct.pack("llHHi", now, 0, 1, 28, 1))
  os.write(fd, struct.pack("llHHi", now, 0, 0, 0, 0))
  time.sleep(0.05)
  os.write(fd, struct.pack("llHHi", now, 0, 1, 28, 0))
  os.write(fd, struct.pack("llHHi", now, 0, 0, 0, 0))
  time.sleep(0.1)
  fcntl.ioctl(fd, 0x5502)
  os.close(fd)
except Exception:
  pass
' 2>/dev/null || true
    else
      exit 0
    fi
  done
) &
exit 0
EOF
  chmod +x /usr/local/bin/aether-greeter-autoclick.sh

  # Evitar condición de carrera en arranque NVMe: esperar a que AccountsService esté listo antes de iniciar LightDM
  mkdir -p /etc/systemd/system/lightdm.service.d
  cat > /etc/systemd/system/lightdm.service.d/override.conf <<EOF
[Unit]
After=systemd-user-sessions.service accounts-daemon.service dbus.service
Wants=accounts-daemon.service

[Service]
ExecStartPre=/bin/sleep 2
EOF
  systemctl daemon-reload 2>/dev/null || true

  # Permitir login sin clave por PAM si el usuario está en nopasswdlogin
  if [ -f /etc/pam.d/lightdm ] && ! grep -q "nopasswdlogin" /etc/pam.d/lightdm; then
    sed -i '1i auth sufficient pam_succeed_if.so user ingroup nopasswdlogin' /etc/pam.d/lightdm 2>/dev/null || true
  fi

  # 1º Buscar la sesión nativa configurada en /usr/share/lightdm/lightdm.conf.d/
  DETECTED_SESSION="$(grep -hE '^user-session=' /usr/share/lightdm/lightdm.conf.d/*.conf 2>/dev/null | head -n 1 | cut -d= -f2 | tr -d '[:space:]' || true)"
  # 2º Si no viene ahí, buscar el .desktop real en /usr/share/xsessions/
  if [ -z "$DETECTED_SESSION" ]; then
    for s in xubuntu xfce ubuntu Lubuntu lxqt default lightdm-xsession; do
      if [ -f "/usr/share/xsessions/${s}.desktop" ]; then
        DETECTED_SESSION="$s"
        break
      fi
    done
  fi

  cat > /etc/lightdm/lightdm.conf.d/99-aether-autologin.conf <<EOF
[Seat:*]
autologin-guest=false
autologin-user=$REAL_USER
autologin-user-timeout=0
greeter-setup-script=/usr/local/bin/aether-greeter-autoclick.sh
EOF
  if [ -n "$DETECTED_SESSION" ]; then
    echo "user-session=$DETECTED_SESSION" >> /etc/lightdm/lightdm.conf.d/99-aether-autologin.conf
    echo "autologin-session=$DETECTED_SESSION" >> /etc/lightdm/lightdm.conf.d/99-aether-autologin.conf
  fi
  cp -f /etc/lightdm/lightdm.conf.d/99-aether-autologin.conf /usr/share/lightdm/lightdm.conf.d/99-aether-autologin.conf 2>/dev/null || true

  # Escribir también /etc/lightdm/lightdm.conf limpio con [Seat:*] y [SeatDefaults]
  cp -f /etc/lightdm/lightdm.conf.d/99-aether-autologin.conf /etc/lightdm/lightdm.conf 2>/dev/null || true
  cat >> /etc/lightdm/lightdm.conf <<EOF

[SeatDefaults]
autologin-guest=false
autologin-user=$REAL_USER
autologin-user-timeout=0
greeter-setup-script=/usr/local/bin/aether-greeter-autoclick.sh
EOF

  # Asegurar ~/.dmrc y AccountsService para que LightDM no falle al buscar la sesión del usuario
  if [ -n "$DETECTED_SESSION" ]; then
    cat > "$USER_HOME/.dmrc" <<EOF
[Desktop]
Session=$DETECTED_SESSION
EOF
    chown "$REAL_USER:$REAL_USER" "$USER_HOME/.dmrc" 2>/dev/null || true
    chmod 644 "$USER_HOME/.dmrc" 2>/dev/null || true

    if [ -d /var/lib/AccountsService/users ]; then
      cat > "/var/lib/AccountsService/users/$REAL_USER" <<EOF
[User]
Session=$DETECTED_SESSION
XSession=$DETECTED_SESSION
SystemAccount=false
EOF
    fi
  fi
fi

# Si usa SDDM (Lubuntu / KDE)
if [ -d /etc/sddm.conf.d ] || command -v sddm >/dev/null 2>&1; then
  mkdir -p /etc/sddm.conf.d
  cat > /etc/sddm.conf.d/autologin.conf <<EOF
[Autologin]
User=$REAL_USER
Session=${DETECTED_SESSION:-xubuntu}
EOF
fi

# Desactivar bloqueadores de pantalla de XFCE / LightDM (light-locker / xfce4-screensaver) y apagado HDMI/suspensión 24/7
rm -f /etc/xdg/autostart/light-locker.desktop /etc/xdg/autostart/xfce4-screensaver.desktop 2>/dev/null || true
systemctl mask sleep.target suspend.target hibernate.target hybrid-sleep.target >/dev/null 2>&1 || true
mkdir -p /etc/X11/xorg.conf.d
cat > /etc/X11/xorg.conf.d/10-aether-nodpms.conf <<'EOF'
Section "ServerFlags"
    Option "BlankTime" "0"
    Option "StandbyTime" "0"
    Option "SuspendTime" "0"
    Option "OffTime" "0"
EndSection

Section "Extensions"
    Option "DPMS" "Disable"
EndSection
EOF

# 3. Quitar cartel de contraseña del "Depósito de claves" (Keyring) al abrir Chrome / AETHER-VJ
echo "[3/6] Eliminando bloqueo del depósito de claves (Keyring) en Chrome / AETHER-VJ..."
rm -rf "$USER_HOME/.local/share/keyrings"
mkdir -p "$USER_HOME/.local/share/keyrings"
# Crear llavero por defecto en blanco (sin contraseña)
cat > "$USER_HOME/.local/share/keyrings/default" <<EOF
Default_keyring
EOF
cat > "$USER_HOME/.local/share/keyrings/Default_keyring.keyring" <<EOF
[keyring]
display-name=Default keyring
ctime=0
mtime=0
lock-on-idle=false
lock-after=false
EOF
chown -R "$REAL_USER:$REAL_USER" "$USER_HOME/.local/share/keyrings" 2>/dev/null || true

# Asegurar que el autostart de Chrome lleve --password-store=basic, limpie el aviso "¿Restaurar páginas?" tras corte de luz y active entrada de audio
AUTOSTART_FILE="$USER_HOME/.config/autostart/aether-kiosk.desktop"
if [ -f "$AUTOSTART_FILE" ]; then
  if ! grep -q -- "--password-store=basic" "$AUTOSTART_FILE"; then
    sed -i 's/--kiosk/--kiosk --password-store=basic/g' "$AUTOSTART_FILE"
  fi
  if ! grep -q "exit_type" "$AUTOSTART_FILE"; then
    sed -i 's/while true; do /while true; do sed -i '\''s\/"exit_type":"Crashed"\/"exit_type":"Normal"\/g; s\/"exited_cleanly":false\/"exited_cleanly":true\/g'\'' ~\/.config\/google-chrome\/Default\/Preferences ~\/.config\/chromium\/Default\/Preferences 2>\/dev\/null || true; pactl set-source-mute @DEFAULT_SOURCE@ 0 2>\/dev\/null || true; pactl set-source-volume @DEFAULT_SOURCE@ 100% 2>\/dev\/null || true; /g' "$AUTOSTART_FILE" 2>/dev/null || true
  fi
  chown "$REAL_USER:$REAL_USER" "$AUTOSTART_FILE" 2>/dev/null || true
fi

# Desactivar bloqueo de pantalla y protector de pantalla en la sesión del usuario
sudo -u "$REAL_USER" dbus-launch gsettings set org.gnome.desktop.session idle-delay 0 2>/dev/null || true
sudo -u "$REAL_USER" dbus-launch gsettings set org.gnome.desktop.screensaver lock-enabled false 2>/dev/null || true
sudo -u "$REAL_USER" dbus-launch gsettings set org.gnome.desktop.screensaver ubuntu-lock-on-suspend false 2>/dev/null || true
sudo -u "$REAL_USER" dbus-launch gsettings set org.gnome.settings-daemon.plugins.power sleep-inactive-ac-type 'nothing' 2>/dev/null || true

# 4. Quitar popups de contraseña del escritorio (Polkit: Red, Wi-Fi, USB, Energía)
echo "[4/6] Desactivando ventanas emergentes de contraseña del sistema (Polkit)..."
mkdir -p /etc/polkit-1/rules.d
cat > /etc/polkit-1/rules.d/99-aether-nopasswd.rules <<EOF
polkit.addRule(function(action, subject) {
    if (subject.user == "$REAL_USER" || subject.isInGroup("sudo")) {
        return polkit.Result.YES;
    }
});
EOF

mkdir -p /etc/polkit-1/localauthority/50-local.d
cat > /etc/polkit-1/localauthority/50-local.d/99-aether-nopasswd.pkla <<EOF
[Allow Everything for Aether User]
Identity=unix-user:$REAL_USER;unix-group:sudo
Action=*
ResultAny=yes
ResultInactive=yes
ResultActive=yes
EOF

# 5. Preparar Red (Ethernet eno1 auto-conexión sin duplicados) y Arranque UEFI para clonar SSD
echo "[5/6] Reparando auto-conexión Ethernet (eno1) sin duplicados y preparando SSD para clonar..."

# ¡CRÍTICO! Eliminar la regla antigua de udev/dispatcher que metía 2.0.0.10/8 en eno1 antes de arrancar NetworkManager
# (eso hacía que NetworkManager creara perfiles 'eno1' fantasma y no pidiera IP de Internet por DHCP al router)
rm -f /etc/udev/rules.d/99-hahan-sl04-usb.rules /etc/NetworkManager/dispatcher.d/99-sl04-usb-dmx 2>/dev/null || true

# Reemplazar sl04-usb-net.sh y granddas-hahan-ip.sh para que SOLO toquen Hahan SL04 (driver hahan_sl04_rndis / VID:PID 2024:1029 / MAC 00:13:26* / 00:15:2a*) y JAMÁS toquen eno1 ni el móvil USB
mkdir -p /etc/NetworkManager/conf.d
cat > /etc/NetworkManager/conf.d/99-hahan-sl04-unmanaged.conf <<'EOF'
[keyfile]
unmanaged-device=interface-name:enx001326*;interface-name:enx00152a*

[device-hahan-sl04]
match-device=driver:hahan_sl04_rndis
managed=0
EOF

cat > /usr/local/bin/sl04-usb-net.sh <<'EOF'
#!/usr/bin/env bash
# Quitar 2.0.0.10/8 de eno1 si estuviera puesta por error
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
elif [ -f "$USER_HOME/resolumeplugin/scripts/aether-usb-tether.sh" ]; then
  cp -f "$USER_HOME/resolumeplugin/scripts/aether-usb-tether.sh" /usr/local/bin/aether-usb-tether.sh
  chmod +x /usr/local/bin/aether-usb-tether.sh
fi

cat > /etc/udev/rules.d/99-aether-usb-tether.rules <<'EOF'
ACTION=="add", SUBSYSTEM=="net", ENV{ID_BUS}=="usb", DRIVERS=="rndis_host|cdc_ether|cdc_ncm|huawei_cdc_ncm|cdc_eem|ipheth|cdc_mbim|qmi_wwan", RUN+="/usr/local/bin/aether-usb-tether.sh --up %k"
EOF

if [ -f "$SCRIPT_DIR/scripts/disable-usb-popups.sh" ]; then
  cp -f "$SCRIPT_DIR/scripts/disable-usb-popups.sh" /usr/local/bin/aether-disable-usb-popups.sh
  chmod +x /usr/local/bin/aether-disable-usb-popups.sh
  bash "$SCRIPT_DIR/scripts/disable-usb-popups.sh" || true
elif [ -f "$USER_HOME/resolumeplugin/scripts/disable-usb-popups.sh" ]; then
  cp -f "$USER_HOME/resolumeplugin/scripts/disable-usb-popups.sh" /usr/local/bin/aether-disable-usb-popups.sh
  chmod +x /usr/local/bin/aether-disable-usb-popups.sh
  bash "$USER_HOME/resolumeplugin/scripts/disable-usb-popups.sh" || true
fi

nmcli general reload 2>/dev/null || true
udevadm control --reload-rules 2>/dev/null || true

mkdir -p /etc/NetworkManager/conf.d
cat > /etc/NetworkManager/conf.d/99-aether-ethernet.conf <<EOF
[main]
no-auto-default=*

[connection]
# Usar siempre la MAC física de cada Mini-PC para pedir IP al router (evita IPs duplicadas al clonar M.2)
ipv4.dhcp-client-id=mac

[device]
match-device=type:ethernet
managed=1
EOF

# Auto-detección de cambio de Mini-PC al clonar con clonadora externa:
# Si este M.2 arranca en otra placa distinta, regenera /etc/machine-id y expande partición si el nuevo M.2 es más grande
cat > /usr/local/bin/aether-clone-hwcheck.sh <<'EOF'
#!/usr/bin/env bash
STAMP_FILE="/var/lib/aether-hw-signature"
CUR_SIG="$(cat /sys/class/dmi/id/product_uuid 2>/dev/null || true)-$(cat /sys/class/net/eno1/address /sys/class/net/en*/address 2>/dev/null | head -n 1 || true)"
OLD_SIG="$(cat "$STAMP_FILE" 2>/dev/null || true)"
if [ -n "$CUR_SIG" ] && [ "$CUR_SIG" != "-" ] && [ "$CUR_SIG" != "$OLD_SIG" ]; then
  echo "$CUR_SIG" > "$STAMP_FILE"
  if [ -n "$OLD_SIG" ]; then
    rm -f /etc/machine-id /var/lib/dbus/machine-id 2>/dev/null || true
    systemd-machine-id-setup 2>/dev/null || true
    ln -sf /etc/machine-id /var/lib/dbus/machine-id 2>/dev/null || true
    if systemctl is-active --quiet NetworkManager 2>/dev/null; then
      systemctl restart --no-block avahi-daemon NetworkManager 2>/dev/null || true
    fi
  fi
  # Si se clonó por bloques (dd / clonadora física) a un M.2 más grande, expandir partición raíz automáticamente
  ROOT_SRC="$(findmnt -n -o SOURCE / 2>/dev/null || true)"
  ROOT_PK="$(lsblk -no PKNAME "$ROOT_SRC" 2>/dev/null | head -n 1 || true)"
  ROOT_PN="$(echo "$ROOT_SRC" | grep -oE '[0-9]+$' || true)"
  if [ -n "$ROOT_PK" ] && [ -n "$ROOT_PN" ]; then
    sgdisk -e "/dev/$ROOT_PK" 2>/dev/null || true
    growpart "/dev/$ROOT_PK" "$ROOT_PN" 2>/dev/null && resize2fs "$ROOT_SRC" 2>/dev/null || true
  fi
fi
EOF
chmod +x /usr/local/bin/aether-clone-hwcheck.sh
/usr/local/bin/aether-clone-hwcheck.sh 2>/dev/null || true

# Activar servicio de arranque temprano para que cualquier M.2 clonado regenere su machine-id ANTES de arrancar red/Avahi
cat > /etc/systemd/system/aether-clone-hwcheck.service <<'EOF'
[Unit]
Description=AETHER-VJ Cloned M.2 Hardware ID & Partition Check
DefaultDependencies=no
After=local-fs.target
Before=NetworkManager.service avahi-daemon.service systemd-networkd.service

[Service]
Type=oneshot
ExecStart=/usr/local/bin/aether-clone-hwcheck.sh
TimeoutStartSec=20
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload 2>/dev/null || true
systemctl enable aether-clone-hwcheck.service 2>/dev/null || true

if command -v nmcli >/dev/null 2>&1; then
  nmcli general reload 2>/dev/null || true
  nmcli networking on 2>/dev/null || true

  # Eliminar perfiles Ethernet duplicados (eno1, eno1 1, Wired connection...) y dejar un único perfil universal auto-conectable
  ETH_UUIDS="$(nmcli -t -f UUID,TYPE connection show 2>/dev/null | awk -F: '$2=="802-3-ethernet"{print $1}')"
  PRIMARY_UUID=""
  for u in $ETH_UUIDS; do
    if [ -z "$PRIMARY_UUID" ]; then
      PRIMARY_UUID="$u"
    else
      nmcli connection delete uuid "$u" 2>/dev/null || true
    fi
  done

  if [ -n "$PRIMARY_UUID" ]; then
    nmcli connection modify "$PRIMARY_UUID" \
      connection.id "Ethernet-Auto" \
      connection.interface-name "" \
      802-3-ethernet.mac-address "" \
      connection.autoconnect yes \
      connection.autoconnect-priority 100 \
      connection.autoconnect-retries 0 \
      connection.permissions "" \
      ipv4.method auto \
      ipv4.addresses "" \
      ipv4.gateway "" \
      ipv6.method auto 2>/dev/null || true
  else
    nmcli connection add type ethernet con-name "Ethernet-Auto" \
      autoconnect yes autoconnect-priority 100 \
      ipv4.method auto ipv6.method auto 2>/dev/null || true
  fi

  # Conectar la tarjeta Ethernet física solo si aún no está conectada (para no cortar una descarga activa)
  ETH_DEV="$(nmcli -t -f DEVICE,TYPE device status 2>/dev/null | awk -F: '$2=="ethernet"{print $1; exit}')"
  if [ -n "$ETH_DEV" ]; then
    ip addr del 2.0.0.10/8 dev "$ETH_DEV" 2>/dev/null || true
    nmcli device set "$ETH_DEV" managed yes 2>/dev/null || true
    nmcli device set "$ETH_DEV" autoconnect yes 2>/dev/null || true
    ETH_STATE="$(nmcli -t -f DEVICE,STATE device status 2>/dev/null | awk -F: -v d="$ETH_DEV" '$1==d{print $2; exit}')"
    if [ "$ETH_STATE" != "connected" ] && [ "$(cat "/sys/class/net/$ETH_DEV/carrier" 2>/dev/null || echo 0)" = "1" ]; then
      nmcli connection up "Ethernet-Auto" ifname "$ETH_DEV" 2>/dev/null || nmcli device connect "$ETH_DEV" 2>/dev/null || true
    fi
  fi

  # Para perfiles Wi-Fi (sin tocar loopback 'lo'): limpiar MAC fijada y permitir conexión antes del login
  WIFI_UUIDS="$(nmcli -t -f UUID,TYPE connection show 2>/dev/null | awk -F: '$2=="802-11-wireless"{print $1}')"
  for u in $WIFI_UUIDS; do
    nmcli connection modify "$u" \
      802-11-wireless.mac-address "" \
      connection.interface-name "" \
      connection.permissions "" \
      802-11-wireless-security.psk-flags 0 2>/dev/null || true
  done
fi
rm -f /etc/udev/rules.d/70-persistent-net.rules 2>/dev/null || true

# Copiar cargador UEFI a la ruta universal /boot/efi/EFI/BOOT/BOOTX64.EFI
# (Imprescindible para que al meter el SSD clonado en otro Mini-PC arranque a la primera sin configurar BIOS)
if [ -d /boot/efi/EFI/ubuntu ]; then
  mkdir -p /boot/efi/EFI/BOOT
  if [ -f /boot/efi/EFI/ubuntu/shimx64.efi ]; then
    cp -f /boot/efi/EFI/ubuntu/shimx64.efi /boot/efi/EFI/BOOT/BOOTX64.EFI 2>/dev/null || true
  fi
  if [ -f /boot/efi/EFI/ubuntu/grubx64.efi ]; then
    cp -f /boot/efi/EFI/ubuntu/grubx64.efi /boot/efi/EFI/BOOT/grubx64.efi 2>/dev/null || true
  fi
  if [ -f /boot/efi/EFI/ubuntu/mmx64.efi ]; then
    cp -f /boot/efi/EFI/ubuntu/mmx64.efi /boot/efi/EFI/BOOT/mmx64.efi 2>/dev/null || true
  fi
  if [ -f /boot/efi/EFI/ubuntu/grub.cfg ]; then
    cp -f /boot/efi/EFI/ubuntu/grub.cfg /boot/efi/EFI/BOOT/grub.cfg 2>/dev/null || true
  fi
fi

# Blindaje anti-cuelgues Intel i915 / C-states, Wi-Fi sin powersave, panic auto-reboot y watchdog
if [ -f "$SCRIPT_DIR/scripts/harden-minipc-stability.sh" ]; then
  cp -f "$SCRIPT_DIR/scripts/harden-minipc-stability.sh" /usr/local/bin/aether-harden-stability.sh
  chmod +x /usr/local/bin/aether-harden-stability.sh
  bash "$SCRIPT_DIR/scripts/harden-minipc-stability.sh" || true
elif [ -f "$USER_HOME/resolumeplugin/scripts/harden-minipc-stability.sh" ]; then
  cp -f "$USER_HOME/resolumeplugin/scripts/harden-minipc-stability.sh" /usr/local/bin/aether-harden-stability.sh
  chmod +x /usr/local/bin/aether-harden-stability.sh
  bash "$USER_HOME/resolumeplugin/scripts/harden-minipc-stability.sh" || true
fi

# 6. Crear comando corto de 1 palabra 'quitar-claves'
echo "[6/6] Creando comando corto 'quitar-claves'..."
cat > /usr/local/bin/quitar-claves <<EOF
#!/usr/bin/env bash
sudo bash "$USER_HOME/resolumeplugin/quitar-claves.sh"
EOF
chmod +x /usr/local/bin/quitar-claves

sync
echo "===================================================================="
echo "  ✅ ¡LISTO! CONTRASEÑAS ELIMINADAS Y SSD PREPARADO PARA CLONAR"
echo "--------------------------------------------------------------------"
echo "  • Ubuntu entrará directo al escritorio sin pedir contraseña."
echo "  • Chrome / AETHER-VJ abrirá sin pedir clave del depósito."
echo "  • El SSD ya tiene arranque UEFI universal y red sin bloqueo MAC,"
echo "    listo para clonarse a todos los demás Mini-PCs."
echo "===================================================================="
