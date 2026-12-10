#!/usr/bin/env bash
# ==============================================================================
# AETHER-VJ // Actualización puntual vía Punto Wi-Fi del Móvil con Auto-Retorno
# Pensado para bolos sin cable RJ45 ni cable USB de datos:
#   1. Apaga momentáneamente AETHER-HOTSPOT (~30-60s).
#   2. Conecta la antena Wi-Fi del Mini-PC al Punto Wi-Fi de tu móvil.
#   3. Descarga la última versión desde GitHub (y opcionalmente GrandDas Luces).
#   4. SIEMPRE (en éxito, error o señal) borra el perfil temporal y vuelve a
#      levantar AETHER-HOTSPOT (AETHER-VJ) automáticamente antes de reiniciar
#      el servicio Node, dejando el resultado guardado para el móvil.
#
# Debe lanzarse mediante systemd-run para sobrevivir al restart de aether-vj.service.
# Uso:
#   sudo bash scripts/update-via-phone-wifi.sh /tmp/aether-phone-wifi-cred-xxx.env
#   sudo bash scripts/update-via-phone-wifi.sh --check-only
# ==============================================================================

set -u

STATUS_FILE="/tmp/aether-phone-wifi-update.json"
LOCK_FILE="/tmp/aether-phone-wifi-update.lock"
TMP_CON="AETHER-PHONE-TMP"
HOTSPOT_CON="AETHER-HOTSPOT"

if [ "${1:-}" = "--check-only" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
  WIFI_IF="$(nmcli -t -f DEVICE,TYPE device 2>/dev/null | awk -F: '$2=="wifi"{print $1; exit}' || true)"
  echo "REPO_DIR=$REPO_DIR"
  echo "WIFI_IF=${WIFI_IF:-none}"
  echo "HOTSPOT_EXISTS=$(nmcli -t -f NAME connection show 2>/dev/null | grep -Fxq "$HOTSPOT_CON" && echo yes || echo no)"
  echo "GIT_OK=$(command -v git >/dev/null 2>&1 && echo yes || echo no)"
  echo "NODE_OK=$(command -v node >/dev/null 2>&1 && echo yes || echo no)"
  exit 0
fi

CRED_FILE="${1:-}"
if [ -z "$CRED_FILE" ] || [ ! -f "$CRED_FILE" ]; then
  echo "[AETHER-WIFI-UPDATE] Falta fichero temporal de credenciales." >&2
  exit 1
fi

# Cargar credenciales y eliminar el fichero temporal de inmediato
# shellcheck disable=SC1090
source "$CRED_FILE"
rm -f "$CRED_FILE"

PHONE_SSID="${PHONE_SSID:-}"
PHONE_PASS="${PHONE_PASS:-}"
REPO_DIR="${REPO_DIR:-/home/aether4/resolumeplugin}"
REPO_URL="${REPO_URL:-https://github.com/Gabichuelo/resolumeplugin.git}"
UPDATE_LUCES="${UPDATE_LUCES:-1}"
WAIT_SEC="${WAIT_SEC:-55}"

if [ -z "$PHONE_SSID" ]; then
  echo "[AETHER-WIFI-UPDATE] PHONE_SSID vacío." >&2
  exit 1
fi

# Lock para evitar ejecuciones simultáneas
if [ -f "$LOCK_FILE" ]; then
  OLD_PID="$(cat "$LOCK_FILE" 2>/dev/null || true)"
  if [ -n "$OLD_PID" ] && kill -0 "$OLD_PID" 2>/dev/null; then
    echo "[AETHER-WIFI-UPDATE] Ya hay una actualización Wi-Fi en curso (PID $OLD_PID)." >&2
    exit 0
  fi
fi
echo "$$" > "$LOCK_FILE"

STARTED_AT="$(date -Iseconds 2>/dev/null || date)"
FINISHED_AT=""
CUR_STATE="running"
CUR_OK="false"
CUR_STAGE="init"
CUR_MSG="Iniciando actualización vía Wi-Fi del móvil..."
BEFORE_COMMIT=""
AFTER_COMMIT=""
CODE_UPDATED=0
UPDATED_FLAG="false"
HOTSPOT_ACTIVE="false"
LOG_TEXT=""
CLEANED_UP=0

append_log() {
  local line="[$(date +%H:%M:%S 2>/dev/null || echo '--:--:--')] $1"
  if [ -n "$LOG_TEXT" ]; then
    LOG_TEXT="${LOG_TEXT}"$'\n'"${line}"
  else
    LOG_TEXT="${line}"
  fi
  echo "$line"
}

write_status() {
  ST_STATE="$CUR_STATE" \
  ST_OK="$CUR_OK" \
  ST_STAGE="$CUR_STAGE" \
  ST_MSG="$CUR_MSG" \
  ST_SSID="$PHONE_SSID" \
  ST_BEFORE="$BEFORE_COMMIT" \
  ST_AFTER="$AFTER_COMMIT" \
  ST_UPDATED="$UPDATED_FLAG" \
  ST_HOTSPOT="$HOTSPOT_ACTIVE" \
  ST_STARTED="$STARTED_AT" \
  ST_FINISHED="$FINISHED_AT" \
  ST_LOG="$LOG_TEXT" \
  ST_OUT="$STATUS_FILE" \
  node -e '
    const fs = require("fs");
    const out = process.env.ST_OUT;
    const data = {
      state: process.env.ST_STATE || "running",
      ok: process.env.ST_OK === "true",
      stage: process.env.ST_STAGE || "",
      message: process.env.ST_MSG || "",
      ssid: process.env.ST_SSID || "",
      beforeCommit: process.env.ST_BEFORE || "",
      afterCommit: process.env.ST_AFTER || "",
      updated: process.env.ST_UPDATED === "true",
      hotspotActive: process.env.ST_HOTSPOT === "true",
      startedAt: process.env.ST_STARTED || null,
      finishedAt: process.env.ST_FINISHED || null,
      log: (process.env.ST_LOG || "").slice(-12000)
    };
    const tmp = out + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(data), "utf8");
    fs.chmodSync(tmp, 0o644);
    fs.renameSync(tmp, out);
  ' >/dev/null 2>&1 || true
}

WIFI_IF="$(nmcli -t -f DEVICE,TYPE device 2>/dev/null | awk -F: '$2=="wifi"{print $1; exit}' || true)"
REPO_USER="$(stat -c '%U' "$REPO_DIR" 2>/dev/null || echo "aether4")"
if [ -z "$REPO_USER" ] || [ "$REPO_USER" = "root" ]; then
  if id -u aether4 >/dev/null 2>&1; then
    REPO_USER="aether4"
  elif id -u aether >/dev/null 2>&1; then
    REPO_USER="aether"
  fi
fi

run_as_repo_user() {
  if [ "$REPO_USER" != "root" ] && command -v sudo >/dev/null 2>&1; then
    sudo -u "$REPO_USER" "$@"
  else
    "$@"
  fi
}

cleanup() {
  if [ "$CLEANED_UP" -eq 1 ]; then
    return
  fi
  CLEANED_UP=1

  CUR_STAGE="restoring_hotspot"
  append_log "Limpiando perfil temporal y restaurando hotspot $HOTSPOT_CON..."
  nmcli connection delete "$TMP_CON" >/dev/null 2>&1 || true
  nmcli radio wifi on >/dev/null 2>&1 || true

  local attempt=1
  while [ "$attempt" -le 3 ]; do
    if nmcli -t -f NAME connection show --active 2>/dev/null | grep -Fxq "$HOTSPOT_CON"; then
      HOTSPOT_ACTIVE="true"
      break
    fi
    if [ -n "$WIFI_IF" ]; then
      nmcli --wait 10 connection up "$HOTSPOT_CON" ifname "$WIFI_IF" >/dev/null 2>&1 || true
    else
      nmcli --wait 10 connection up "$HOTSPOT_CON" >/dev/null 2>&1 || true
    fi
    if nmcli -t -f NAME connection show --active 2>/dev/null | grep -Fxq "$HOTSPOT_CON"; then
      HOTSPOT_ACTIVE="true"
      break
    fi
    sleep 1
    attempt=$((attempt + 1))
  done

  if [ "$HOTSPOT_ACTIVE" != "true" ] && [ -f "$REPO_DIR/setup-hotspot-linux.sh" ]; then
    append_log "Reconstruyendo hotspot con setup-hotspot-linux.sh --no-restart..."
    bash "$REPO_DIR/setup-hotspot-linux.sh" --no-restart >/dev/null 2>&1 || true
    if nmcli -t -f NAME connection show --active 2>/dev/null | grep -Fxq "$HOTSPOT_CON"; then
      HOTSPOT_ACTIVE="true"
    fi
  fi

  append_log "Estado hotspot $HOTSPOT_CON: $HOTSPOT_ACTIVE"
  FINISHED_AT="$(date -Iseconds 2>/dev/null || date)"
  if [ "$CUR_OK" = "true" ]; then
    CUR_STATE="done"
  else
    CUR_STATE="error"
  fi
  CUR_STAGE="finished"
  write_status
  rm -f "$LOCK_FILE"

  if [ "$CODE_UPDATED" -eq 1 ]; then
    sleep 1
    pkill -TERM -f "/opt/google/chrome/[c]hrome" >/dev/null 2>&1 || true
    systemctl restart aether-vj.service >/dev/null 2>&1 || true
  fi
}

trap cleanup EXIT INT TERM

write_status

if [ -z "$WIFI_IF" ]; then
  CUR_OK="false"
  CUR_MSG="❌ No se encontró antena Wi-Fi para conectar al móvil."
  append_log "$CUR_MSG"
  exit 1
fi

# Esperar 3s para que la respuesta HTTP 200 llegue al móvil antes de bajar el hotspot
append_log "Preparando cambio temporal en $WIFI_IF hacia '$PHONE_SSID' (ventana ${WAIT_SEC}s)..."
sleep 3

CUR_STAGE="connecting_phone"
CUR_MSG="Buscando Punto Wi-Fi '$PHONE_SSID'..."
write_status

nmcli connection down "$HOTSPOT_CON" >/dev/null 2>&1 || true
nmcli connection delete "$TMP_CON" >/dev/null 2>&1 || true

CONNECTED=0
DEADLINE=$(( $(date +%s) + WAIT_SEC ))
TRY=0

while [ "$(date +%s)" -lt "$DEADLINE" ]; do
  TRY=$((TRY + 1))
  append_log "Intento $TRY: escaneando y conectando a '$PHONE_SSID'..."
  nmcli connection delete "$TMP_CON" >/dev/null 2>&1 || true
  nmcli device wifi rescan ifname "$WIFI_IF" >/dev/null 2>&1 || true
  sleep 2

  if [ -n "$PHONE_PASS" ]; then
    if nmcli --wait 12 device wifi connect "$PHONE_SSID" password "$PHONE_PASS" ifname "$WIFI_IF" name "$TMP_CON" >/dev/null 2>&1; then
      CONNECTED=1
      break
    fi
  else
    if nmcli --wait 12 device wifi connect "$PHONE_SSID" ifname "$WIFI_IF" name "$TMP_CON" >/dev/null 2>&1; then
      CONNECTED=1
      break
    fi
  fi
  sleep 3
done

if [ "$CONNECTED" -ne 1 ]; then
  CUR_OK="false"
  CUR_MSG="❌ No se encontró o no se pudo conectar a '$PHONE_SSID' en ${WAIT_SEC}s (¿activaste Zona Wi-Fi y contraseña correcta?). Hotspot AETHER-VJ restaurado."
  append_log "$CUR_MSG"
  exit 1
fi

# Nunca dejar autoconnect activo en el perfil temporal del móvil
nmcli connection modify "$TMP_CON" connection.autoconnect no >/dev/null 2>&1 || true
append_log "✅ Conectado al Wi-Fi del móvil '$PHONE_SSID'."

CUR_STAGE="waiting_internet"
CUR_MSG="Conectado a '$PHONE_SSID'. Comprobando acceso a GitHub..."
write_status

NET_OK=0
NET_DEADLINE=$(( $(date +%s) + 15 ))
while [ "$(date +%s)" -lt "$NET_DEADLINE" ]; do
  if curl -4sI --max-time 4 https://github.com >/dev/null 2>&1; then
    NET_OK=1
    break
  fi
  sleep 2
done

if [ "$NET_OK" -ne 1 ]; then
  CUR_OK="false"
  CUR_MSG="❌ Conectado a '$PHONE_SSID', pero sin salida a Internet/GitHub tras 15s. Hotspot AETHER-VJ restaurado."
  append_log "$CUR_MSG"
  exit 1
fi

CUR_STAGE="updating_repo"
CUR_MSG="Descargando última versión de AETHER-VJ desde GitHub..."
write_status

cd "$REPO_DIR" || {
  CUR_OK="false"
  CUR_MSG="❌ No existe la carpeta $REPO_DIR."
  append_log "$CUR_MSG"
  exit 1
}

BEFORE_COMMIT="$(run_as_repo_user git -c safe.directory="*" rev-parse --short HEAD 2>/dev/null || echo "")"
append_log "Commit actual antes de actualizar: ${BEFORE_COMMIT:-desconocido}"

UPDATE_OUT=""
if ! UPDATE_OUT="$(run_as_repo_user env REPO_URL="$REPO_URL" bash -lc '
  set -e
  git -c safe.directory="*" checkout -- js/aether-projector.bundle.js js/aether-vj.bundle.js 2>/dev/null || true
  if [ -n "$REPO_URL" ]; then
    git -c safe.directory="*" remote set-url origin "$REPO_URL" || true
  fi
  (git -c safe.directory="*" fetch -4 origin main || git -c safe.directory="*" fetch origin main)
  git -c safe.directory="*" reset --hard origin/main
  node build-bundle.js
' 2>&1)"; then
  append_log "$UPDATE_OUT"
  CUR_OK="false"
  CUR_MSG="❌ Error al descargar o compilar desde GitHub. Hotspot AETHER-VJ restaurado."
  exit 1
fi
append_log "$(echo "$UPDATE_OUT" | tail -n 12)"

AFTER_COMMIT="$(run_as_repo_user git -c safe.directory="*" rev-parse --short HEAD 2>/dev/null || echo "")"
append_log "Commit tras actualizar: ${AFTER_COMMIT:-desconocido}"

if [ "$UPDATE_LUCES" = "1" ] && [ -d "/opt/planecreator" ] && [ -f "$REPO_DIR/instalar-luces-sl04.sh" ]; then
  CUR_STAGE="updating_luces"
  CUR_MSG="Actualizando también GrandDas Luces SL04..."
  write_status
  append_log "Ejecutando instalar-luces-sl04.sh..."
  LUCES_OUT="$(bash "$REPO_DIR/instalar-luces-sl04.sh" 2>&1 || true)"
  append_log "$(echo "$LUCES_OUT" | tail -n 8)"
fi

# Marcar éxito antes de cleanup() para que restaure hotspot y reinicie servicio
CUR_OK="true"
if [ -n "$BEFORE_COMMIT" ] && [ -n "$AFTER_COMMIT" ] && [ "$BEFORE_COMMIT" != "$AFTER_COMMIT" ]; then
  UPDATED_FLAG="true"
  CODE_UPDATED=1
  CUR_MSG="✅ Actualizado vía Wi-Fi '$PHONE_SSID': $BEFORE_COMMIT → $AFTER_COMMIT. Hotspot AETHER-VJ restaurado."
else
  UPDATED_FLAG="false"
  CODE_UPDATED=1
  CUR_MSG="✅ Ya estabas en la última versión (${AFTER_COMMIT:-main}). Hotspot AETHER-VJ restaurado."
fi
append_log "$CUR_MSG"

exit 0
