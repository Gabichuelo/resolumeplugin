#!/usr/bin/env bash
# ==============================================================================
# AETHER-VJ // Bloquear ventanas emergentes USB (Honor Suite / HiSuite / CD-ROM)
# Evita que conectar el móvil por USB abra carpetas o CD-ROM virtuales encima de
# Chrome en modo Kiosco, sin afectar al anclaje de red USB ni al montaje manual.
# ==============================================================================

set -u

if [ "$(id -u)" -ne 0 ]; then
  echo "[AETHER-USB-POPUPS] Ejecuta con sudo." >&2
  exit 1
fi

# 1. Reglas udev para ocultar/ignorar CD-ROM virtuales de móviles (Honor Suite / HiSuite / Android)
mkdir -p /etc/udev/rules.d
cat > /etc/udev/rules.d/99-aether-block-phone-cdrom.rules <<'EOF'
# Bloquear CD-ROM virtuales de móviles (Honor Suite / HiSuite / Android) para que no abran ventanas sobre el Kiosco
SUBSYSTEM=="block", ENV{ID_BUS}=="usb", ENV{ID_CDROM}=="1", ENV{UDISKS_IGNORE}="1", ENV{UDISKS_AUTO}="0", ENV{UDISKS_PRESENTATION_HIDE}="1"
SUBSYSTEM=="block", ATTRS{idVendor}=="12d1", ENV{ID_CDROM}=="1", ENV{UDISKS_IGNORE}="1", ENV{UDISKS_AUTO}="0", ENV{UDISKS_PRESENTATION_HIDE}="1"
SUBSYSTEM=="block", ATTRS{idVendor}=="339b", ENV{ID_CDROM}=="1", ENV{UDISKS_IGNORE}="1", ENV{UDISKS_AUTO}="0", ENV{UDISKS_PRESENTATION_HIDE}="1"
SUBSYSTEM=="block", ATTRS{idVendor}=="3537", ENV{ID_CDROM}=="1", ENV{UDISKS_IGNORE}="1", ENV{UDISKS_AUTO}="0", ENV{UDISKS_PRESENTATION_HIDE}="1"
SUBSYSTEM=="block", ENV{ID_FS_LABEL}=="*Honor*|*HiSuite*|*Suite*", ENV{UDISKS_IGNORE}="1", ENV{UDISKS_AUTO}="0", ENV{UDISKS_PRESENTATION_HIDE}="1"
EOF
udevadm control --reload-rules 2>/dev/null || true

# 2. Desactivar automontaje y apertura automática de ventanas en XFCE / GNOME / Cinnamon / PCManFM
mkdir -p /etc/dconf/profile /etc/dconf/db/local.d
if [ ! -f /etc/dconf/profile/user ]; then
  cat > /etc/dconf/profile/user <<'EOF'
user-db:user
system-db:local
EOF
fi

cat > /etc/dconf/db/local.d/00-aether-no-automount <<'EOF'
[org/gnome/desktop/media-handling]
automount=false
automount-open=false
autorun-never=true

[org/nemo/preferences/media-handling]
automount=false
automount-open=false
autorun-never=true

[org/cinnamon/desktop/media-handling]
automount=false
automount-open=false
autorun-never=true
EOF
command -v dconf >/dev/null 2>&1 && dconf update 2>/dev/null || true

for h in /home/*; do
  [ -d "$h" ] || continue
  u="$(basename "$h")"
  id -u "$u" >/dev/null 2>&1 || continue

  # XFCE thunar-volman
  xfconf_dir="$h/.config/xfce4/xfconf/xfce-perchannel-xml"
  mkdir -p "$xfconf_dir"
  cat > "$xfconf_dir/thunar-volman.xml" <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<channel name="thunar-volman" version="1.0">
  <property name="automount-drives" type="empty">
    <property name="enabled" type="bool" value="false"/>
  </property>
  <property name="automount-media" type="empty">
    <property name="enabled" type="bool" value="false"/>
  </property>
  <property name="autobrowse" type="empty">
    <property name="enabled" type="bool" value="false"/>
  </property>
  <property name="autorun" type="empty">
    <property name="enabled" type="bool" value="false"/>
  </property>
</channel>
EOF
  chown -R "$u:$u" "$h/.config/xfce4" 2>/dev/null || true

  if command -v xfconf-query >/dev/null 2>&1; then
    sudo -u "$u" xfconf-query -c thunar-volman -p /automount-drives/enabled -s false --create -t bool 2>/dev/null || true
    sudo -u "$u" xfconf-query -c thunar-volman -p /automount-media/enabled -s false --create -t bool 2>/dev/null || true
    sudo -u "$u" xfconf-query -c thunar-volman -p /autobrowse/enabled -s false --create -t bool 2>/dev/null || true
    sudo -u "$u" xfconf-query -c thunar-volman -p /autorun/enabled -s false --create -t bool 2>/dev/null || true
  fi

  if command -v gsettings >/dev/null 2>&1; then
    sudo -u "$u" dbus-launch gsettings set org.gnome.desktop.media-handling automount false 2>/dev/null || true
    sudo -u "$u" dbus-launch gsettings set org.gnome.desktop.media-handling automount-open false 2>/dev/null || true
    sudo -u "$u" dbus-launch gsettings set org.gnome.desktop.media-handling autorun-never true 2>/dev/null || true
  fi

  # PCManFM (si existe configuración previa)
  for pcman_cfg in "$h"/.config/pcmanfm/*/pcmanfm.conf; do
    [ -f "$pcman_cfg" ] || continue
    sed -i -E 's/^mount_on_startup=.*/mount_on_startup=0/; s/^mount_removable=.*/mount_removable=0/; s/^autorun=.*/autorun=0/' "$pcman_cfg" 2>/dev/null || true
    chown "$u:$u" "$pcman_cfg" 2>/dev/null || true
  done
done

# 3. Desmontar cualquier CD-ROM virtual ya montado (/dev/sr*) y cerrar ventanas Honor/HiSuite sobre el Kiosco
for sr in /dev/sr*; do
  [ -e "$sr" ] && umount "$sr" 2>/dev/null || true
done

if command -v xdotool >/dev/null 2>&1 && pgrep -f -- "--kiosk" >/dev/null 2>&1; then
  for wid in $(DISPLAY=:0 xdotool search --onlyvisible --name "Honor|HiSuite|HiLink" 2>/dev/null || true); do
    DISPLAY=:0 xdotool windowclose "$wid" 2>/dev/null || DISPLAY=:0 xdotool windowminimize "$wid" 2>/dev/null || true
  done
  DISPLAY=:0 xdotool search --onlyvisible --class "google-chrome|chromium" windowactivate windowraise 2>/dev/null || true
fi

exit 0
