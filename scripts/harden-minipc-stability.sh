#!/usr/bin/env bash
# ==============================================================================
# AETHER-VJ // Blindaje Anti-Cuelgues para Mini-PC Linux en Bolos (24/7)
# Idempotente: seguro de ejecutar múltiples veces.
#   1. GRUB Intel Skylake / i915: evita bloqueos por C-states profundos / DC / PSR
#   2. Wi-Fi Hotspot: desactiva ahorro de energía (wifi.powersave = 2)
#   3. Sysctl Kernel: reinicio automático ante hardlockup / softlockup / oops
#   4. Watchdog (iTCO_wdt / softdog) + systemd RuntimeWatchdogSec=30s
# ==============================================================================

set -u

if [ "$(id -u)" -ne 0 ]; then
  echo "[AETHER-STABILITY] Ejecuta con sudo." >&2
  exit 1
fi

echo "===================================================================="
echo "  🛡️  AETHER-VJ // BLINDAJE ANTI-CUELGUES MINI-PC"
echo "===================================================================="

# 1. GRUB Intel Skylake / i915 anti-freeze flags
echo "[1/4] Configurando flags estables en GRUB (intel_idle.max_cstate=2, i915.enable_dc=0, i915.enable_psr=0)..."
mkdir -p /etc/default/grub.d
cat > /etc/default/grub.d/99-aether-stability.cfg <<'EOF'
# AETHER-VJ: evitar cuelgues secos en Intel Skylake (i915) / C-states profundos en uso 24/7
case " $GRUB_CMDLINE_LINUX_DEFAULT " in
  *" intel_idle.max_cstate="*) ;;
  *) GRUB_CMDLINE_LINUX_DEFAULT="$GRUB_CMDLINE_LINUX_DEFAULT intel_idle.max_cstate=2" ;;
esac
case " $GRUB_CMDLINE_LINUX_DEFAULT " in
  *" i915.enable_dc="*) ;;
  *) GRUB_CMDLINE_LINUX_DEFAULT="$GRUB_CMDLINE_LINUX_DEFAULT i915.enable_dc=0" ;;
esac
case " $GRUB_CMDLINE_LINUX_DEFAULT " in
  *" i915.enable_psr="*) ;;
  *) GRUB_CMDLINE_LINUX_DEFAULT="$GRUB_CMDLINE_LINUX_DEFAULT i915.enable_psr=0" ;;
esac
EOF

if command -v update-grub >/dev/null 2>&1; then
  update-grub 2>&1 | tail -n 10 || true
else
  echo "  ⚠️  update-grub no disponible en este sistema."
fi

# 2. Desactivar ahorro de energía Wi-Fi para estabilidad del Hotspot AETHER-VJ
echo "[2/4] Desactivando ahorro de energía Wi-Fi (wifi.powersave = 2)..."
mkdir -p /etc/NetworkManager/conf.d
cat > /etc/NetworkManager/conf.d/99-aether-wifi-nopowersave.conf <<'EOF'
[connection]
wifi.powersave = 2
EOF
nmcli general reload 2>/dev/null || true
if command -v iw >/dev/null 2>&1; then
  for wdev in $(nmcli -t -f DEVICE,TYPE device 2>/dev/null | awk -F: '$2=="wifi"{print $1}'); do
    iw dev "$wdev" set power_save off 2>/dev/null || true
  done
fi

# 3. Sysctl: reinicio automático en caso de lockup o oops del kernel
echo "[3/4] Activando auto-reinicio ante kernel lockup / oops (sysctl)..."
mkdir -p /etc/sysctl.d
cat > /etc/sysctl.d/99-aether-panic.conf <<'EOF'
kernel.hardlockup_panic = 1
kernel.softlockup_panic = 1
kernel.panic = 5
kernel.panic_on_oops = 1
EOF
sysctl -p /etc/sysctl.d/99-aether-panic.conf 2>&1 || true

# 4. Watchdog de hardware (iTCO_wdt) con fallback softdog + systemd RuntimeWatchdogSec=30s
echo "[4/4] Configurando Watchdog (iTCO_wdt / softdog) y systemd RuntimeWatchdogSec=30s..."
mkdir -p /etc/modules-load.d /etc/systemd/system.conf.d

modprobe iTCO_wdt 2>/dev/null || true
WDT_MOD=""
if [ -e /dev/watchdog ] || [ -e /dev/watchdog0 ]; then
  WDT_MOD="iTCO_wdt"
else
  modprobe softdog 2>/dev/null || true
  if [ -e /dev/watchdog ] || [ -e /dev/watchdog0 ]; then
    WDT_MOD="softdog"
  fi
fi

if [ -n "$WDT_MOD" ]; then
  echo "$WDT_MOD" > /etc/modules-load.d/99-aether-watchdog.conf
  echo "  ✅ Módulo watchdog activo en /dev/watchdog*: $WDT_MOD"
else
  echo "  ⚠️  No apareció /dev/watchdog ni con iTCO_wdt ni con softdog."
fi

cat > /etc/systemd/system.conf.d/99-aether-watchdog.conf <<'EOF'
[Manager]
RuntimeWatchdogSec=30s
RebootWatchdogSec=2min
EOF
systemctl daemon-reexec 2>/dev/null || true

echo "--------------------------------------------------------------------"
echo "  📋 RESUMEN DEL BLINDAJE"
echo "  • GRUB cmdline:      $(grep -m1 -o 'intel_idle\.max_cstate=[^ "]*' /boot/grub/grub.cfg 2>/dev/null || echo 'pendiente')"
echo "  • Wi-Fi powersave:   wifi.powersave = 2 (desactivado)"
echo "  • Sysctl panic:      hardlockup=$(sysctl -n kernel.hardlockup_panic 2>/dev/null), softlockup=$(sysctl -n kernel.softlockup_panic 2>/dev/null), panic=$(sysctl -n kernel.panic 2>/dev/null)s, oops=$(sysctl -n kernel.panic_on_oops 2>/dev/null)"
echo "  • Watchdog módulo:   ${WDT_MOD:-ninguno} | RuntimeWatchdogUSec=$(systemctl show --property=RuntimeWatchdogUSec --value 2>/dev/null || echo 'N/A')"
echo "  ℹ️  Nota: sysctl, Wi-Fi y Watchdog ya están activos ahora; los flags de GRUB entrarán en vigor al reiniciar."
echo "===================================================================="
