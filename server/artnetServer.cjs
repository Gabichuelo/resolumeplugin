const http = require('http');
const dgram = require('dgram');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const os = require('os');
const { exec } = require('child_process');

const PORT = 3031;
const ARTNET_PORT = 6454;
const SCAN_LIBRARY_PATH = 'C:\\Daslight 5\\ScanLibrary';
const USER_SHOWS_PATH = 'F:\\APPS\\Planecreator\\PARA APP LUCES';
const LOCAL_SHOWS_DIR = path.join(__dirname, '..', 'shows');
const AUTOSAVE_FILE_PATH = path.join(LOCAL_SHOWS_DIR, 'ultimo_show.granddas.json');
const EXTRA_SHOW_DIRS = [
  LOCAL_SHOWS_DIR,
  'F:\\APPS\\Planecreator\\PARA APP LUCES',
  'C:\\Users\\gabic\\Documents\\Daslight 5\\Projects',
  'C:\\Users\\gabic\\Downloads',
  'F:\\',
];

const udpSocket = dgram.createSocket({ type: 'udp4', reuseAddr: true });
const interfaceSockets = new Map(); // localIp -> { socket, ifaceName, mac, isHahanUsb }
const discoveredNodes = new Map();

// Stage Remote Wi-Fi synchronization state
let latestConsoleState = {
  updatedAt: 0,
  activeMacroLookId: 'cue_rainbow',
  activeColorId: null,
  activePosId: 'transparent',
  activeMoveFxId: 'auto',
  moveFxSize: 0.65,
  moveFxSpeed: 1.0,
  globalMaster: 1,
  globalBlackout: false,
  worklightActive: false,
  blinderOverride: false,
  strobeOverrideMode: 'off',
  safeStrobe: true,
  aetherSyncEnabled: false,
  aetherSyncBlackout: true,
  freezeOverride: false,
  hazeBlastActive: false,
  autoShowRunning: true,
  highlightedFixtureId: null,
  groupCalibrations: {},
  fixtures: [],
  profiles: [],
};
let remoteCommandQueue = [];

// Live telemetry received from local AETHER-VJ (:8080/api/light-sync)
let aetherSyncLive = {
  connected: false,
  serverUp: false,
  updatedAt: 0,
  lastPollAt: 0,
  bpm: 126,
  currentBeat: 1,
  beatPulse: 0,
  audioBass: 0,
  audioMid: 0,
  audioHigh: 0,
  paletteTarget: 0,
  paletteRgbA: [0, 220, 255],
  paletteRgbB: [255, 0, 140],
  blackout: false,
  flash: false,
  strobeBurst: false,
  safeStrobe: true,
};

// ---------------------------------------------------------------------------
// REMOTE PIN SECURITY: phones/tablets on the Wi-Fi need a 4-digit PIN.
// The PIN is persisted in shows/remote_pin.txt so it survives restarts,
// and it is embedded in the QR URL so scanning the QR logs in automatically.
// Requests from the PC itself (127.0.0.1) never need the PIN.
// ---------------------------------------------------------------------------
const REMOTE_PIN_FILE = path.join(LOCAL_SHOWS_DIR, 'remote_pin.txt');
let REMOTE_PIN = '';
try {
  if (fs.existsSync(REMOTE_PIN_FILE)) {
    REMOTE_PIN = fs.readFileSync(REMOTE_PIN_FILE, 'utf8').trim();
  }
} catch {}
if (!/^\d{4,8}$/.test(REMOTE_PIN)) {
  REMOTE_PIN = '1234';
  try {
    if (!fs.existsSync(LOCAL_SHOWS_DIR)) fs.mkdirSync(LOCAL_SHOWS_DIR, { recursive: true });
    fs.writeFileSync(REMOTE_PIN_FILE, REMOTE_PIN, 'utf8');
  } catch {}
}

// Linux Hahan SL04 USB Auto-IP (2.0.0.10/8) + Mini-PC Telemetry
let lastCpuTimes = null;
let currentCpuPercent = 0;
let updateRepoUrl = 'https://github.com/Gabichuelo/resolumeplugin.git';
let updateBranch = 'luces';
let lastUpdateAt = null;

function sampleCpuPercent() {
  const cpus = os.cpus();
  if (!cpus || !cpus.length) return 0;
  let idle = 0;
  let total = 0;
  for (const cpu of cpus) {
    for (const type of Object.keys(cpu.times)) total += cpu.times[type];
    idle += cpu.times.idle;
  }
  if (lastCpuTimes) {
    const idleDiff = idle - lastCpuTimes.idle;
    const totalDiff = total - lastCpuTimes.total;
    if (totalDiff > 0) {
      currentCpuPercent = Math.max(0, Math.min(100, Math.round((1 - idleDiff / totalDiff) * 100)));
    }
  }
  lastCpuTimes = { idle, total };
  return currentCpuPercent;
}
sampleCpuPercent();
setInterval(sampleCpuPercent, 2000);

function readCpuTempC() {
  if (process.platform !== 'linux') return null;
  try {
    const zones = ['/sys/class/thermal/thermal_zone0/temp', '/sys/class/thermal/thermal_zone1/temp', '/sys/class/thermal/thermal_zone2/temp'];
    let maxC = null;
    for (const z of zones) {
      if (fs.existsSync(z)) {
        const raw = parseInt(fs.readFileSync(z, 'utf8').trim(), 10);
        if (Number.isFinite(raw) && raw > 0) {
          const c = raw > 1000 ? Math.round(raw / 1000) : raw;
          if (c > 10 && c < 115 && (maxC === null || c > maxC)) maxC = c;
        }
      }
    }
    return maxC;
  } catch {
    return null;
  }
}

function getSystemStatsSnapshot() {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = Math.max(0, totalMem - freeMem);
  const cpus = os.cpus() || [];
  return {
    cpuPercent: currentCpuPercent,
    cpuCores: cpus.length,
    ramUsedMb: Math.round(usedMem / (1024 * 1024)),
    ramTotalMb: Math.round(totalMem / (1024 * 1024)),
    ramPercent: totalMem > 0 ? Math.round((usedMem / totalMem) * 100) : 0,
    cpuTempC: readCpuTempC(),
    updateRepoUrl,
    updateBranch,
    lastUpdateAt,
  };
}

if (process.platform === 'linux') {
  let lastSl04FixAttemptAt = 0;
  const hasSl04Ip2x = () => {
    try {
      const nets = os.networkInterfaces();
      for (const addrs of Object.values(nets)) {
        if (!Array.isArray(addrs)) continue;
        for (const a of addrs) {
          if (a.family === 'IPv4' && !a.internal && a.address.startsWith('2.')) {
            return true;
          }
        }
      }
    } catch {}
    return false;
  };
  const ensureSl04UsbIp = () => {
    // Only invoke sudo helper when no 2.x.x.x USB interface is up (prevents PAM/sudo journal spam every 10s)
    if (hasSl04Ip2x()) {
      refreshNetworkInterfaceSockets();
      return;
    }
    const now = Date.now();
    if (now - lastSl04FixAttemptAt < 30000) {
      refreshNetworkInterfaceSockets();
      return;
    }
    lastSl04FixAttemptAt = now;
    exec(
      'sudo -n /usr/local/bin/sl04-usb-net.sh 2>/dev/null || sudo -n /usr/local/bin/granddas-hahan-ip.sh 2>/dev/null || true',
      () => {
        refreshNetworkInterfaceSockets();
      }
    );
  };
  ensureSl04UsbIp();
  setInterval(ensureSl04UsbIp, 10000);
}

// Localhost 5Hz poller for AETHER-VJ (:8080/api/light-sync)
(function startAetherLightSyncPoller() {
  let inFlight = false;
  let lastPollAttempt = 0;

  const pollOnce = () => {
    const now = Date.now();
    const fast = Boolean(latestConsoleState.aetherSyncEnabled);
    if (inFlight || (!fast && now - lastPollAttempt < 1400)) return;
    inFlight = true;
    lastPollAttempt = now;

    const req = http.get('http://127.0.0.1:8080/api/light-sync', { timeout: 180 }, (res) => {
      let body = '';
      res.on('data', (c) => (body += c));
      res.on('end', () => {
        inFlight = false;
        if (res.statusCode !== 200) {
          aetherSyncLive.serverUp = false;
          aetherSyncLive.connected = false;
          return;
        }
        try {
          const data = JSON.parse(body);
          if (data && data.ok) {
            const stale = !data.updatedAt || Date.now() - Number(data.updatedAt) > 6000;
            aetherSyncLive = {
              connected: !stale,
              serverUp: true,
              updatedAt: Number(data.updatedAt) || 0,
              lastPollAt: Date.now(),
              bpm: Number(data.bpm) || 126,
              currentBeat: Number(data.currentBeat) || 1,
              beatPulse: Number(data.beatPulse) || 0,
              audioBass: Number(data.audioBass) || 0,
              audioMid: Number(data.audioMid) || 0,
              audioHigh: Number(data.audioHigh) || 0,
              paletteTarget: Number(data.paletteTarget) || 0,
              paletteRgbA: Array.isArray(data.paletteRgbA) && data.paletteRgbA.length === 3 ? data.paletteRgbA : aetherSyncLive.paletteRgbA,
              paletteRgbB: Array.isArray(data.paletteRgbB) && data.paletteRgbB.length === 3 ? data.paletteRgbB : aetherSyncLive.paletteRgbB,
              blackout: Boolean(data.blackout),
              flash: Boolean(data.flash),
              strobeBurst: Boolean(data.strobeBurst),
              safeStrobe: data.safeStrobe !== false,
            };
          }
        } catch {
          aetherSyncLive.serverUp = false;
          aetherSyncLive.connected = false;
        }
      });
    });
    req.on('timeout', () => {
      req.destroy();
      inFlight = false;
    });
    req.on('error', () => {
      inFlight = false;
      aetherSyncLive.serverUp = false;
      aetherSyncLive.connected = false;
    });
  };

  setInterval(pollOnce, 200);
})();

function isLocalRequest(req) {
  const a = (req.socket && req.socket.remoteAddress) || '';
  return a === '127.0.0.1' || a === '::1' || a === '::ffff:127.0.0.1';
}

function hasValidRemotePin(req, parsedUrl) {
  if (isLocalRequest(req)) return true;
  const fromHeader = req.headers['x-granddas-pin'];
  const fromQuery = parsedUrl.searchParams.get('pin');
  return fromHeader === REMOTE_PIN || fromQuery === REMOTE_PIN;
}

// ---------------------------------------------------------------------------
// ROTATING SHOW BACKUPS: shows/backups/show_YYYY-MM-DD_HH-MM-SS.granddas.json
// A snapshot is taken at most every 2 minutes while editing (keeps last 30),
// plus on demand before risky actions (change rig, factory reset, restore).
// ---------------------------------------------------------------------------
const BACKUP_DIR = path.join(LOCAL_SHOWS_DIR, 'backups');
const MAX_BACKUPS = 30;
const BACKUP_INTERVAL_MS = 2 * 60 * 1000;
let lastBackupAt = 0;

function writeShowBackup(showObj, reason) {
  try {
    if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
    const safeReason = String(reason || 'auto').replace(/[^a-z0-9_-]/gi, '').slice(0, 24) || 'auto';
    const fileName = `show_${stamp}_${safeReason}.granddas.json`;
    fs.writeFileSync(path.join(BACKUP_DIR, fileName), JSON.stringify(showObj), 'utf8');
    lastBackupAt = Date.now();

    // Prune oldest backups beyond MAX_BACKUPS
    const files = fs
      .readdirSync(BACKUP_DIR)
      .filter((f) => f.endsWith('.granddas.json'))
      .sort();
    while (files.length > MAX_BACKUPS) {
      const oldest = files.shift();
      try {
        fs.unlinkSync(path.join(BACKUP_DIR, oldest));
      } catch {}
    }
    return fileName;
  } catch {
    return null;
  }
}

function getLanAddresses() {
  const lanIps = [];
  try {
    const nets = os.networkInterfaces();
    for (const [ifaceName, addrs] of Object.entries(nets)) {
      if (!Array.isArray(addrs)) continue;
      for (const addr of addrs) {
        if (addr.family !== 'IPv4' || addr.internal) continue;
        // Exclude Hahan 2.x.x.x and APIPA 169.254.x.x so only real Wi-Fi / LAN IPs are shown for mobile QR
        if (addr.address.startsWith('2.') || addr.address.startsWith('169.254.')) continue;
        lanIps.push({
          ip: addr.address,
          ifaceName,
          url: `http://${addr.address}:5175/?remote=1&pin=${REMOTE_PIN}`,
        });
      }
    }
  } catch {}
  return lanIps;
}

function handleIncomingArtNetMessage(msg, rinfo, viaIface) {
  try {
    if (msg.length >= 10 && msg.toString('ascii', 0, 7) === 'Art-Net') {
      const opCode = msg.readUInt16LE(8);
      // OpPollReply = 0x2100
      if (opCode === 0x2100 && msg.length >= 100) {
        const shortName = msg.toString('ascii', 26, 44).replace(/\0.*$/g, '').trim();
        const longName = msg.toString('ascii', 44, 108).replace(/\0.*$/g, '').trim();
        const swOut = msg.length >= 194 ? [msg[190], msg[191], msg[192], msg[193]] : [0, 1, 2, 3];
        const prev = discoveredNodes.get(rinfo.address);
        const universes = prev?.universes ? new Set(prev.universes) : new Set();
        universes.add(swOut[0]);
        discoveredNodes.set(rinfo.address, {
          ip: rinfo.address,
          shortName: shortName || 'Hahan Light Box',
          longName: longName || "Hahan's Super Lighting SL04 Box",
          viaInterface: viaIface || prev?.viaInterface || 'USB RNDIS',
          universes: Array.from(universes).sort(),
          lastSeen: new Date().toISOString(),
        });
      }
    }
  } catch {}
}

udpSocket.on('message', (msg, rinfo) => handleIncomingArtNetMessage(msg, rinfo, 'default'));

udpSocket.bind(() => {
  try {
    udpSocket.setBroadcast(true);
  } catch (err) {
    // ignore broadcast error if interface doesn't support it yet
  }
});

let artnetConfig = {
  enabled: true,
  targetIp: '2.0.0.44', // Detected from user's Hahan Light Box in Daslight 5
  broadcastIp: '255.255.255.255',
  useBroadcast: true,
  universeOffset: 0, // 0 = Uni 1->SubUni 0 (Standard Art-Net / Hahan), 1 = Uni 1->SubUni 1
  port: ARTNET_PORT,
  packetsSent: 0,
  hahanUsbAdapter: null,
  lastError: null,
};

/**
 * Automatically binds a UDP socket on port 6454 to every active IPv4 adapter
 * (especially the Hahan USB RNDIS adapter 00:13:26 / 169.254.x.x / 2.x.x.x)
 * so Windows routes Art-Net packets directly into the Hahan USB wire!
 */
function refreshNetworkInterfaceSockets() {
  try {
    const nets = os.networkInterfaces();
    for (const [ifaceName, addrs] of Object.entries(nets)) {
      if (!Array.isArray(addrs)) continue;
      for (const addr of addrs) {
        if (addr.family !== 'IPv4' || addr.internal) continue;
        const mac = (addr.mac || '').toLowerCase();
        const lowerIface = ifaceName.toLowerCase();
        const isHahanUsb =
          mac.startsWith('00:13:26') ||
          addr.address.startsWith('2.') ||
          lowerIface.includes('ethernet 2') ||
          lowerIface.startsWith('usb') ||
          lowerIface.startsWith('enx001326') ||
          lowerIface.includes('rndis');

        if (isHahanUsb) {
          artnetConfig.hahanUsbAdapter = `${ifaceName} (${addr.address} · MAC ${mac})`;
        }

        if (!interfaceSockets.has(addr.address)) {
          try {
            const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });
            sock.on('error', () => {});
            sock.on('message', (msg, rinfo) =>
              handleIncomingArtNetMessage(msg, rinfo, `${ifaceName} (${addr.address})`)
            );
            sock.bind(ARTNET_PORT, addr.address, () => {
              try {
                sock.setBroadcast(true);
              } catch {}
            });
            interfaceSockets.set(addr.address, {
              socket: sock,
              ifaceName,
              localIp: addr.address,
              mac,
              isHahanUsb,
            });
          } catch {}
        } else {
          const entry = interfaceSockets.get(addr.address);
          entry.isHahanUsb = isHahanUsb;
        }
      }
    }
  } catch {}
}

refreshNetworkInterfaceSockets();
setInterval(refreshNetworkInterfaceSockets, 4000);

function sendArtPollPacket() {
  refreshNetworkInterfaceSockets();
  // 14-byte ArtPoll packet (OpPoll = 0x2000)
  const buf = Buffer.alloc(14);
  buf.write('Art-Net\0', 0, 8, 'ascii');
  buf[8] = 0x00;
  buf[9] = 0x20; // OpPoll 0x2000 LE
  buf[10] = 0x00;
  buf[11] = 14;  // ProtVer 14
  buf[12] = 0x02; // TalkToMe
  buf[13] = 0x00;

  // Send over every bound interface socket (especially Hahan USB RNDIS!)
  for (const entry of interfaceSockets.values()) {
    try {
      entry.socket.send(buf, 0, buf.length, ARTNET_PORT, '255.255.255.255');
      if (entry.localIp.startsWith('2.')) {
        entry.socket.send(buf, 0, buf.length, ARTNET_PORT, '2.255.255.255');
        entry.socket.send(buf, 0, buf.length, ARTNET_PORT, artnetConfig.targetIp);
      }
    } catch {}
  }

  const targets = [artnetConfig.targetIp, '2.255.255.255', '255.255.255.255'];
  targets.forEach((ip) => {
    try {
      udpSocket.send(buf, 0, buf.length, ARTNET_PORT, ip);
    } catch {}
  });
}

setTimeout(sendArtPollPacket, 300);
setInterval(sendArtPollPacket, 5000);

let sequenceCounter = 1;

/**
 * Builds an authentic Art-Net ArtDmx (OpOutput 0x5000) packet for a 512-channel universe
 */
function buildArtDmxPacket(universeIndex0Based, dmx512Array) {
  const buf = Buffer.alloc(18 + 512);
  // 0..7: "Art-Net\0"
  buf.write('Art-Net\0', 0, 8, 'ascii');
  // 8..9: OpCode 0x5000 (Little-Endian: 0x00, 0x50)
  buf[8] = 0x00;
  buf[9] = 0x50;
  // 10..11: ProtVer 14 (Big-Endian: 0x00, 0x0e)
  buf[10] = 0x00;
  buf[11] = 14;
  // 12: Sequence (1..255)
  buf[12] = sequenceCounter;
  sequenceCounter = (sequenceCounter % 255) + 1;
  // 13: Physical port
  buf[13] = 0;
  // 14..15: SubUni (low byte) & Net (high byte)
  buf[14] = universeIndex0Based & 0xff;
  buf[15] = (universeIndex0Based >> 8) & 0x7f;
  // 16..17: Length 512 (Big-Endian: 0x02, 0x00)
  buf[16] = 0x02;
  buf[17] = 0x00;

  for (let i = 0; i < 512; i++) {
    const val = dmx512Array[i] || 0;
    buf[18 + i] = Math.max(0, Math.min(255, val | 0));
  }
  return buf;
}

/**
 * Sends a set of 1-based universes { "1": [512], "2": [512], ... } to the Hahan box / Art-Net network.
 */
function sendUniversesToArtnet(universes) {
  if (!artnetConfig.enabled || !universes) return;
  const destIp = artnetConfig.useBroadcast ? artnetConfig.broadcastIp : artnetConfig.targetIp;
  const offset = Number(artnetConfig.universeOffset) || 0;

  // Find Hahan USB RNDIS interface sockets so packets never get misrouted to Internet router
  const hahanSockets = Array.from(interfaceSockets.values()).filter((e) => e.isHahanUsb);

  Object.keys(universes).forEach((uniKey) => {
    const uni1Based = parseInt(uniKey, 10) || 1;
    const dmxArr = universes[uniKey];
    if (!Array.isArray(dmxArr)) return;
    const subUni = Math.max(0, uni1Based - 1 + offset);
    const packet = buildArtDmxPacket(subUni, dmxArr);
    const onSent = (err) => {
      if (err) {
        artnetConfig.lastError = err.message;
      } else {
        artnetConfig.packetsSent++;
        artnetConfig.lastError = null;
      }
    };

    if (hahanSockets.length > 0) {
      hahanSockets.forEach((entry) => {
        const targets = new Set();
        if (entry.localIp.startsWith('2.')) {
          if (!artnetConfig.useBroadcast) {
            for (const node of discoveredNodes.values()) {
              if (node && node.ip && node.ip.startsWith('2.')) targets.add(node.ip);
            }
          }
          if (targets.size === 0) targets.add('2.255.255.255');
        } else if (entry.localIp.startsWith('169.254.')) {
          targets.add('169.254.255.255');
        } else {
          targets.add('255.255.255.255');
        }
        let first = true;
        for (const ip of targets) {
          entry.socket.send(packet, 0, packet.length, artnetConfig.port, ip, first ? onSent : undefined);
          first = false;
        }
      });
    } else {
      udpSocket.send(packet, 0, packet.length, artnetConfig.port, destIp, onSent);
    }
  });
}

// DMX CONTINUOUS HEARTBEAT, KEEP-ALIVE & HEADLESS MINI PC AUTONOMOUS ENGINE:
// Starts transmitting Art-Net DMX512 frames immediately on server boot (so the physical green LED
// on the Hahan SL04 Box lights up right away!). When no browser is actively streaming frames
// (e.g. headless Linux Mini PC with the user's phone screen locked in their pocket), it evaluates
// the active 4-Button mode directly against the saved show (ultimo_show.granddas.json) at 30 Hz!
let lastUniversesFrame = {
  1: new Array(512).fill(0),
  2: new Array(512).fill(0),
  3: new Array(512).fill(0),
  4: new Array(512).fill(0),
};
let lastFrameReceivedAt = 0;
let lastConsoleFrameAt = 0;
let cachedShowData = null;
let cachedShowMtime = 0;

function hydrateConsoleStateFromShow(show, forceCalibrations = false) {
  if (!show || typeof show !== 'object') return;
  if (Array.isArray(show.fixtures)) {
    latestConsoleState.fixtures = show.fixtures;
  }
  if (Array.isArray(show.profiles)) {
    latestConsoleState.profiles = show.profiles;
  }
  if (
    show.groupCalibrations &&
    typeof show.groupCalibrations === 'object' &&
    (forceCalibrations ||
      !latestConsoleState.groupCalibrations ||
      Object.keys(latestConsoleState.groupCalibrations).length === 0)
  ) {
    latestConsoleState.groupCalibrations = JSON.parse(JSON.stringify(show.groupCalibrations));
  }
}

function getCachedShowData() {
  try {
    if (!fs.existsSync(AUTOSAVE_FILE_PATH)) return null;
    const st = fs.statSync(AUTOSAVE_FILE_PATH);
    if (!cachedShowData || st.mtimeMs !== cachedShowMtime) {
      cachedShowData = JSON.parse(fs.readFileSync(AUTOSAVE_FILE_PATH, 'utf8'));
      cachedShowMtime = st.mtimeMs;
      hydrateConsoleStateFromShow(cachedShowData, false);
    }
    return cachedShowData;
  } catch {
    return cachedShowData;
  }
}

hydrateConsoleStateFromShow(getCachedShowData(), true);

const HEADLESS_COLOR_RGB = {
  white: [255, 255, 255, 255],
  warm_white: [255, 200, 125, 255],
  red: [255, 0, 0, 0],
  amber: [255, 130, 0, 20],
  green: [0, 255, 65, 0],
  cyan: [0, 235, 255, 0],
  blue: [15, 70, 255, 0],
  magenta: [255, 0, 170, 0],
  uv: [110, 0, 255, 0],
};

const HEADLESS_AUTO_LOOKS = [
  'cue_intro',
  'cue_verse',
  'cue_buildup',
  'cue_drop',
  'cue_techno',
  'cue_rainbow',
  'cue_warm_break',
  'cue_fan_wave',
  'cue_beam_cross',
  'cue_club_pulse',
];

let headlessClockSec = 0;
let headlessLastTickMs = Date.now();
const headlessFixtureSmooth = new Map();

function pickNearestColorWheelSlot(colorOverrideId, r, g, b, wheelMap) {
  if (!wheelMap || typeof wheelMap !== 'object') return 0;
  if (colorOverrideId && wheelMap[colorOverrideId] !== undefined) {
    return wheelMap[colorOverrideId];
  }
  let bestKey = 'white';
  let bestDist = Infinity;
  for (const [k, dmxVal] of Object.entries(wheelMap)) {
    const rgb = HEADLESS_COLOR_RGB[k];
    if (!rgb || typeof dmxVal !== 'number') continue;
    const dr = r - rgb[0];
    const dg = g - rgb[1];
    const db = b - rgb[2];
    const dist = dr * dr + dg * dg + db * db;
    if (dist < bestDist) {
      bestDist = dist;
      bestKey = k;
    }
  }
  return wheelMap[bestKey] ?? wheelMap.white ?? 0;
}

function writeChannelByte(targetUni, baseAddr, oneBasedCh, val) {
  if (!oneBasedCh || oneBasedCh < 1) return;
  const chIdx = baseAddr + oneBasedCh - 1;
  if (chIdx >= 0 && chIdx < 512) {
    targetUni[chIdx] = Math.max(0, Math.min(255, Math.round(val)));
  }
}

const VALID_MOVE_FX_IDS = new Set(['auto', 'static', 'circle_sym', 'tilt_wave', 'pan_sweep', 'figure8']);

function resolveHeadlessBasePositionNorm(posId, signedOffset, positionCalibrations) {
  if (!posId || posId === 'transparent') {
    return { panNorm: 0, tiltNorm: 0.15 };
  }
  const custom = positionCalibrations && positionCalibrations[posId];
  if (custom && typeof custom.panOffsetNorm === 'number' && typeof custom.tiltOffsetNorm === 'number') {
    return {
      panNorm: custom.panOffsetNorm + signedOffset * (Number(custom.fanFactor) || 0),
      tiltNorm: custom.tiltOffsetNorm,
    };
  }
  switch (posId) {
    case 'downstage':
      return { panNorm: 0, tiltNorm: -0.35 };
    case 'sky_fan':
      return { panNorm: signedOffset * 0.45, tiltNorm: 0.65 };
    case 'wide_roof':
      return { panNorm: signedOffset * 0.85, tiltNorm: 0.78 };
    case 'x_cross':
      return { panNorm: signedOffset < 0 ? 0.55 : -0.55, tiltNorm: 0.15 };
    case 'dj_booth':
      return { panNorm: -signedOffset * 0.35, tiltNorm: -0.45 };
    case 'floor_wash':
      return { panNorm: 0, tiltNorm: -0.82 };
    case 'center_focus':
      return { panNorm: -signedOffset * 0.5, tiltNorm: -0.15 };
    default:
      return { panNorm: 0, tiltNorm: 0.15 };
  }
}

function evaluateAutonomousHeadlessDmx() {
  const show = getCachedShowData();
  if (!show || !Array.isArray(show.fixtures) || !Array.isArray(show.profiles)) {
    return lastUniversesFrame;
  }
  hydrateConsoleStateFromShow(show, false);

  const uniMap = {
    1: new Array(512).fill(0),
    2: new Array(512).fill(0),
    3: new Array(512).fill(0),
    4: new Array(512).fill(0),
  };
  const hasFixInUni = { 1: false, 2: false, 3: false, 4: false };

  const nowMs = Date.now();
  const rawDt = Math.max(0.005, Math.min(0.25, (nowMs - headlessLastTickMs) / 1000));
  headlessLastTickMs = nowMs;

  const syncActive = Boolean(latestConsoleState.aetherSyncEnabled && aetherSyncLive.connected);
  const tempoScale = syncActive ? Math.max(0.55, Math.min(1.9, (aetherSyncLive.bpm || 126) / 126)) : 1;
  if (!latestConsoleState.freezeOverride) {
    headlessClockSec += rawDt * tempoScale;
  }
  const t = headlessClockSec;

  const syncedBlackout = syncActive && latestConsoleState.aetherSyncBlackout && aetherSyncLive.blackout;
  const syncedFlash = syncActive && latestConsoleState.aetherSyncBlackout && aetherSyncLive.flash;
  const syncedStrobeBurst = syncActive && latestConsoleState.aetherSyncBlackout && aetherSyncLive.strobeBurst;

  const isBlackout = Boolean(latestConsoleState.globalBlackout || syncedBlackout);
  const isBlinder = Boolean(latestConsoleState.blinderOverride || syncedFlash);
  const strobeMode = syncedStrobeBurst
    ? 'slow'
    : latestConsoleState.strobeOverrideMode || 'off';
  const safeStrobeOn = latestConsoleState.safeStrobe !== false;

  const master = isBlackout
    ? 0
    : isBlinder
      ? 1
      : typeof latestConsoleState.globalMaster === 'number'
        ? latestConsoleState.globalMaster
        : 1;

  // Cycle across all 10 scenes in Auto-Show every 20s
  const lookId = latestConsoleState.autoShowRunning
    ? HEADLESS_AUTO_LOOKS[Math.floor(t / 20) % HEADLESS_AUTO_LOOKS.length]
    : latestConsoleState.activeMacroLookId || 'cue_rainbow';

  const posId = latestConsoleState.activePosId || 'transparent';
  const moveFxId = VALID_MOVE_FX_IDS.has(latestConsoleState.activeMoveFxId)
    ? latestConsoleState.activeMoveFxId
    : 'auto';
  const moveFxSize = Math.max(0.15, Math.min(1.0, Number(latestConsoleState.moveFxSize) || 0.65));
  const moveFxSpeed = Math.max(0.3, Math.min(2.5, Number(latestConsoleState.moveFxSpeed) || 1.0));
  const colorOverrideId = latestConsoleState.activeColorId || null;
  const cals =
    latestConsoleState.groupCalibrations && Object.keys(latestConsoleState.groupCalibrations).length > 0
      ? latestConsoleState.groupCalibrations
      : show.groupCalibrations || {};

  const anyGroupSolo = Object.values(cals).some((c) => c && c.soloActive);
  const anyGroupFlash = Object.values(cals).some((c) => c && c.flashActive);
  const highlightId = latestConsoleState.highlightedFixtureId || null;

  const instantSnap =
    isBlackout || isBlinder || anyGroupFlash || Boolean(highlightId) || strobeMode !== 'off' || Boolean(latestConsoleState.freezeOverride);
  const tau = instantSnap ? 0.03 : 0.45;
  const alpha = 1 - Math.exp(-rawDt / tau);

  // Count fixtures per group so each group has centered left/right symmetry
  const groupTotals = {};
  show.fixtures.forEach((f) => {
    const gKey = f.groupId || 'beams';
    groupTotals[gKey] = (groupTotals[gKey] || 0) + 1;
  });
  const groupSeen = {};

  show.fixtures.forEach((fix, idx) => {
    const prof = show.profiles.find((p) => p.id === fix.profileId);
    if (!prof || !prof.channels) return;
    const isArrayCh = Array.isArray(prof.channels);
    const chMap = isArrayCh ? {} : prof.channels;
    const rules = prof.dmxRules || {};

    const grpKey = fix.groupId || 'beams';
    const grpIdx = groupSeen[grpKey] || 0;
    groupSeen[grpKey] = grpIdx + 1;
    const grpTotal = Math.max(1, groupTotals[grpKey] || 1);

    const uNum = Math.max(1, Math.min(4, fix.universe || 1));
    hasFixInUni[uNum] = true;
    const targetUni = uniMap[uNum];
    const baseAddr = Math.max(1, Math.min(512, fix.address || 1)) - 1;
    const half = (grpTotal - 1) / 2;
    const signedOffset = half > 0 ? (grpIdx - half) / half : 0; // -1 .. +1 within group
    const symIdx = Math.abs(grpIdx - half);
    const phase = symIdx * 0.85;
    const mirrorSign = grpIdx % 2 === 0 ? 1 : -1;

    const grpCal = cals[grpKey] || {};
    const groupFlash = Boolean(grpCal.flashActive);
    const groupMuted = Boolean(
      (grpCal.blackout && !groupFlash) || (anyGroupSolo && !grpCal.soloActive && !groupFlash)
    );
    const groupMaster =
      groupFlash ? 1 : typeof grpCal.masterDimmer === 'number' ? Math.max(0, Math.min(1, grpCal.masterDimmer)) : 1;

    const isHighlighted = Boolean(highlightId && fix.id === highlightId);
    const mutedByHighlight = Boolean(highlightId && fix.id !== highlightId);

    const isBlinderFix = grpKey === 'blinders' || prof.id === 'cob_blinder_4ch';
    const isStrobeFix = grpKey === 'strobes' || prof.id === 'strobo_ip65_18ch';

    let basePanNorm = 0;
    let baseTiltNorm = 0.15;
    let lookPanDelta = 0;
    let lookTiltDelta = 0;
    let staticAimOverride = null;
    let r = 0,
      g = 220,
      b = 255,
      w = 0,
      dim = 255;
    let shutterStrobe = 0;
    let prismActive = false;
    let tubeDim = 0;
    let tubeStrobe = 0;

    if (isHighlighted) {
      r = 255;
      g = 255;
      b = 255;
      w = 255;
      dim = 255;
      staticAimOverride = { pan: 128, tilt: 150 };
      tubeDim = isStrobeFix ? 255 : 0;
    } else if (mutedByHighlight || isBlackout || (groupMuted && !isBlinder)) {
      r = 0;
      g = 0;
      b = 0;
      w = 0;
      dim = 0;
      tubeDim = 0;
    } else if (latestConsoleState.worklightActive) {
      r = 255;
      g = 210;
      b = 145;
      w = 255;
      dim = isBlinderFix ? 115 : 218;
      staticAimOverride = { pan: 128, tilt: 152 };
      tubeDim = isStrobeFix ? 105 : 0;
    } else {
      const mT = t * moveFxSpeed;
      switch (lookId) {
        case 'cue_intro': {
          lookPanDelta = Math.sin(mT * 0.32 + phase) * 0.35 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 0.25 + phase) * 0.22;
          r = 20;
          g = 150;
          b = 255;
          w = 35;
          dim = Math.round(145 + 55 * ((Math.sin(t * 1.1 + phase) + 1) / 2));
          break;
        }
        case 'cue_verse': {
          basePanNorm = signedOffset * 0.32;
          lookPanDelta = Math.sin(mT * 0.55 + grpIdx * 0.4) * 0.25;
          lookTiltDelta = Math.cos(mT * 0.55 + phase) * 0.24;
          if (grpIdx % 2 === 0) {
            r = 0; g = 220; b = 255; w = 20;
          } else {
            r = 255; g = 185; b = 100; w = 140;
          }
          dim = 205;
          break;
        }
        case 'cue_buildup': {
          const rise = ((mT * 0.35) % 1);
          lookPanDelta = Math.sin(mT * 1.4 + phase) * 0.46 * mirrorSign;
          lookTiltDelta = -0.25 + rise * 0.65;
          r = 165;
          g = 40;
          b = 255;
          w = Math.round(rise * 160);
          dim = Math.round(130 + rise * 125);
          if (isStrobeFix && rise > 0.72) {
            const burst = ((t * (safeStrobeOn ? 2.8 : 7.5) + grpIdx * 0.25) % 1) < 0.38;
            tubeDim = burst ? 220 : 0;
          }
          break;
        }
        case 'cue_drop': {
          lookPanDelta = Math.sin(mT * 2.1 + phase) * 0.65 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 4.2 + phase) * 0.52;
          const pulse = (Math.sin(t * 7.5 + grpIdx * 1.4) + 1) / 2;
          dim = Math.round(150 + pulse * 105);
          prismActive = true;
          if (grpIdx % 2 === 0) {
            r = 255; g = 90; b = 0; w = 40;
          } else {
            r = 255; g = 0; b = 110; w = 80;
          }
          if (isStrobeFix) {
            const hitSlot = Math.floor(t * (safeStrobeOn ? 2.6 : 6.0) + grpIdx) % grpTotal;
            if (hitSlot === 0) tubeDim = 255;
          }
          break;
        }
        case 'cue_techno': {
          lookPanDelta = Math.sin(mT * 1.7 + phase * 1.3) * 0.58 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 1.7 + phase) * 0.44;
          const gate = ((t * 2.4 + grpIdx * 0.25) % 1) < 0.62 ? 1 : 0.32;
          if (grpIdx % 3 === 0) {
            r = 0; g = 255; b = 125; w = 0;
          } else {
            r = 130; g = 0; b = 255; w = 0;
          }
          dim = Math.round(255 * gate);
          break;
        }
        case 'cue_warm_break': {
          lookPanDelta = Math.sin(mT * 0.42 + phase) * 0.42 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 0.42 + phase) * 0.2;
          r = 255; g = 195; b = 110; w = 210;
          dim = isBlinderFix ? 95 : 215;
          break;
        }
        case 'cue_fan_wave': {
          basePanNorm = signedOffset * 0.65;
          lookPanDelta = Math.sin(mT * 0.8 + signedOffset * 1.6) * 0.28;
          lookTiltDelta = Math.sin(mT * 1.4 - signedOffset * 2.2) * 0.46;
          prismActive = true;
          const hue = (t * 28 + grpIdx * 24) % 360;
          const hr = (hue * Math.PI) / 180;
          r = Math.round(((Math.sin(hr) + 1) / 2) * 255);
          g = Math.round(((Math.sin(hr + 2.094) + 1) / 2) * 255);
          b = Math.round(((Math.sin(hr + 4.188) + 1) / 2) * 255);
          w = 25;
          dim = 240;
          break;
        }
        case 'cue_beam_cross': {
          basePanNorm = -signedOffset * 0.62;
          lookPanDelta = Math.sin(mT * 1.1) * 0.22 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 1.1 + symIdx * 0.5) * 0.36;
          if (grpIdx % 2 === 0) {
            r = 0; g = 240; b = 255; w = 80;
          } else {
            r = 255; g = 0; b = 170; w = 80;
          }
          dim = 245;
          break;
        }
        case 'cue_club_pulse': {
          lookPanDelta = Math.sin(mT * 1.2 + phase) * 0.48 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 1.8 + phase) * 0.38;
          const beatEnv = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2)), 2);
          dim = Math.round(125 + beatEnv * 130);
          r = 255; g = 45; b = 140; w = Math.round(beatEnv * 110);
          break;
        }
        default: {
          // cue_rainbow
          lookPanDelta = Math.sin(mT * 0.95 + phase) * 0.56 * mirrorSign;
          lookTiltDelta = Math.cos(mT * 0.95 + phase) * 0.42;
          prismActive = true;
          const hue = (t * 35 + grpIdx * 45) % 360;
          const hRad = (hue * Math.PI) / 180;
          r = Math.round(((Math.sin(hRad) + 1) / 2) * 255);
          g = Math.round(((Math.sin(hRad + 2.094) + 1) / 2) * 255);
          b = Math.round(((Math.sin(hRad + 4.188) + 1) / 2) * 255);
          w = 30;
          dim = 255;
          break;
        }
      }

      // Position Palette override (MA2 Base Target) — relative FX runs ON TOP of this base!
      if (posId && posId !== 'transparent') {
        const targetBase = resolveHeadlessBasePositionNorm(
          posId,
          signedOffset,
          show.positionCalibrations
        );
        basePanNorm = targetBase.panNorm;
        baseTiltNorm = targetBase.tiltNorm;
      }

      // Live AETHER-VJ Sync (palette + BPM/bass punch) when enabled & no manual color lock
      if (syncActive) {
        const bassBoost = Math.max(aetherSyncLive.audioBass || 0, aetherSyncLive.beatPulse || 0);
        dim = Math.min(255, Math.round(dim * (0.78 + bassBoost * 0.32)));
        if (!colorOverrideId) {
          const palCol = grpIdx % 2 === 0 ? aetherSyncLive.paletteRgbA : aetherSyncLive.paletteRgbB;
          if (Array.isArray(palCol) && palCol.length === 3) {
            r = Number(palCol[0]) || 0;
            g = Number(palCol[1]) || 0;
            b = Number(palCol[2]) || 0;
            w = 0;
          }
        }
      }

      // Manual Color Bump Override
      if (colorOverrideId && HEADLESS_COLOR_RGB[colorOverrideId]) {
        [r, g, b, w] = HEADLESS_COLOR_RGB[colorOverrideId];
      }

      // Group behavior rules for Cegadoras (blinders) & Strobo 2024 plate vs tube:
      // Cegadoras stay OFF in normal ambient looks so they don't blind the crowd nonstop,
      // gently warm in cue_warm_break, and pulse slightly on drop peaks.
      if (isBlinderFix) {
        if (lookId === 'cue_warm_break') {
          r = 255; g = 180; b = 80; w = 140; dim = 95;
        } else if (lookId === 'cue_drop') {
          const dropAccent = Math.pow(Math.max(0, Math.sin(t * Math.PI * 1.5 + grpIdx * 1.6)), 6);
          r = 255; g = 210; b = 120; w = 220;
          dim = dropAccent > 0.55 ? Math.round(dropAccent * 210) : 0;
        } else {
          dim = 0;
        }
      } else if (isStrobeFix && strobeMode === 'off') {
        // Keep Strobo RGB plate rich (65%-95% on calm looks, 100% on energetic looks)
        const plateScale =
          lookId === 'cue_intro' || lookId === 'cue_verse' || lookId === 'cue_warm_break' ? 0.72 : 0.92;
        dim = Math.round(dim * plateScale);
      }

      // 6-Mode Strobe Override (honors Safe Strobe <= 3 Hz)
      if (strobeMode && strobeMode !== 'off') {
        const rawHz = strobeMode === 'slow' ? 3 : strobeMode === 'medium' ? 8 : 14;
        const hz = safeStrobeOn ? Math.min(3, rawHz) : rawHz;
        const gateOpen = ((nowMs / 1000) * hz) % 1 < 0.45;
        prismActive = false;
        if (strobeMode === 'alternate') {
          const slot = Math.floor((nowMs / 1000) * hz * 2) % 2;
          dim = grpIdx % 2 === slot ? 255 : 0;
          tubeDim = isStrobeFix && grpIdx % 2 === slot ? 255 : 0;
        } else if (strobeMode === 'random_sparkle') {
          const slice = Math.floor((nowMs / 1000) * (safeStrobeOn ? 3 : 12) + grpIdx * 1.73);
          const hash = Math.sin(slice * 12.9898 + idx * 78.233) * 43758.5453;
          const on = hash - Math.floor(hash) < 0.35;
          dim = on ? 255 : 0;
          tubeDim = isStrobeFix && on ? 255 : 0;
          if (on) { r = 255; g = 255; b = 255; w = 255; }
        } else if (strobeMode === 'uv_rave') {
          const slot = Math.floor((nowMs / 1000) * hz * 2 + grpIdx) % 2;
          dim = gateOpen ? 255 : 0;
          tubeDim = 0;
          if (slot === 0) { r = 160; g = 0; b = 255; w = 0; }
          else { r = 0; g = 240; b = 255; w = 0; }
        } else {
          if (strobeMode === 'fast') { r = 255; g = 255; b = 255; w = 255; }
          dim = gateOpen ? 255 : 0;
          tubeDim = isStrobeFix && gateOpen ? 255 : 0;
          shutterStrobe = safeStrobeOn
            ? (rules.strobeSlow ?? 45)
            : strobeMode === 'slow'
              ? (rules.strobeSlow ?? 50)
              : strobeMode === 'medium'
                ? (rules.strobeMed ?? 120)
                : (rules.strobeFast ?? 210);
          tubeStrobe = strobeMode === 'fast' && !safeStrobeOn ? (rules.strobeFast ?? 242) : (rules.strobeSlow ?? 65);
        }
      }

      if ((isBlinder || groupFlash) && !isBlackout) {
        r = 255;
        g = 255;
        b = 255;
        w = 255;
        dim = 255;
        tubeDim = isStrobeFix ? 255 : 0;
        tubeStrobe = 0;
        shutterStrobe = 0;
        prismActive = false;
      }
    }

    // Combine MA2 Base Position + Relative Movement FX Delta, then map into calibrated DMX bounds
    let pan = 128;
    let tilt = 168;
    if (staticAimOverride) {
      pan = staticAimOverride.pan;
      tilt = staticAimOverride.tilt;
    } else {
      let fxPanDelta = 0;
      let fxTiltDelta = 0;
      const fxAng = t * 1.35 * moveFxSpeed + phase;
      if (moveFxId === 'static') {
        fxPanDelta = 0;
        fxTiltDelta = 0;
      } else if (moveFxId === 'circle_sym') {
        fxPanDelta = Math.cos(fxAng) * 0.55 * moveFxSize * mirrorSign;
        fxTiltDelta = Math.sin(fxAng) * 0.55 * moveFxSize;
      } else if (moveFxId === 'tilt_wave') {
        fxPanDelta = 0;
        fxTiltDelta = Math.sin(t * 1.5 * moveFxSpeed + phase) * 0.65 * moveFxSize;
      } else if (moveFxId === 'pan_sweep') {
        fxPanDelta = Math.sin(fxAng) * 0.65 * moveFxSize * mirrorSign;
        fxTiltDelta = 0;
      } else if (moveFxId === 'figure8') {
        const figAng = t * 1.25 * moveFxSpeed + phase;
        fxPanDelta = Math.sin(figAng) * 0.62 * moveFxSize * mirrorSign;
        fxTiltDelta = Math.sin(figAng * 2) * 0.48 * moveFxSize;
      } else {
        // 'auto': run active look's relative movement scaled by moveFxSize around Base Position!
        const sizeScale = moveFxSize / 0.65;
        fxPanDelta = lookPanDelta * sizeScale;
        fxTiltDelta = lookTiltDelta * sizeScale;
      }

      const effPanNorm = Math.max(-1, Math.min(1, basePanNorm + fxPanDelta));
      const effTiltNorm = Math.max(-1, Math.min(1, baseTiltNorm + fxTiltDelta));

      const panLeft = grpCal && typeof grpCal.panLeftDmx === 'number' ? grpCal.panLeftDmx : 0;
      const panRight = grpCal && typeof grpCal.panRightDmx === 'number' ? grpCal.panRightDmx : 255;
      const tiltFloor = grpCal && typeof grpCal.tiltFloorDmx === 'number' ? grpCal.tiltFloorDmx : 0;
      const tiltSky = grpCal && typeof grpCal.tiltSkyDmx === 'number' ? grpCal.tiltSkyDmx : 255;

      const rawP = grpCal && grpCal.invertPanGroup ? -effPanNorm : effPanNorm;
      const rawT = grpCal && grpCal.invertTiltGroup ? -effTiltNorm : effTiltNorm;

      pan = panLeft + ((rawP + 1) * 0.5) * (panRight - panLeft);
      tilt = tiltFloor + ((rawT + 1) * 0.5) * (tiltSky - tiltFloor);

      const pMin = Math.min(panLeft, panRight);
      const pMax = Math.max(panLeft, panRight);
      const tMin = Math.min(tiltFloor, tiltSky);
      const tMax = Math.max(tiltFloor, tiltSky);
      pan = Math.max(pMin, Math.min(pMax, pan));
      tilt = Math.max(tMin, Math.min(tMax, tilt));
    }

    // Apply physical mounting offsets & per-fixture inversions
    pan += ((fix.panOffsetDegrees || 0) / 540) * 255;
    tilt += ((fix.tiltOffsetDegrees || 0) / 270) * 255;
    if (fix.panInvert) pan = 255 - pan;
    if (fix.tiltInvert) tilt = 255 - tilt;
    pan = Math.max(0, Math.min(255, pan));
    tilt = Math.max(0, Math.min(255, tilt));

    // Smooth crossfade / exponential interpolation across looks (~1.5s-2s glide)
    const smoothKey = fix.id || `fix_${idx}`;
    const prevS = headlessFixtureSmooth.get(smoothKey);
    const effectiveMaster = isHighlighted ? 1 : (isBlinder || groupFlash) && !isBlackout ? 1 : master * groupMaster;
    const targetDim = dim * effectiveMaster;
    const targetTubeDim = tubeDim * effectiveMaster;
    const sm = prevS
      ? {
          pan: prevS.pan + (pan - prevS.pan) * alpha,
          tilt: prevS.tilt + (tilt - prevS.tilt) * alpha,
          r: prevS.r + (r - prevS.r) * alpha,
          g: prevS.g + (g - prevS.g) * alpha,
          b: prevS.b + (b - prevS.b) * alpha,
          w: prevS.w + (w - prevS.w) * alpha,
          dim: prevS.dim + (targetDim - prevS.dim) * alpha,
          tubeDim: (prevS.tubeDim ?? targetTubeDim) + (targetTubeDim - (prevS.tubeDim ?? targetTubeDim)) * alpha,
        }
      : { pan, tilt, r, g, b, w, dim: targetDim, tubeDim: targetTubeDim };
    headlessFixtureSmooth.set(smoothKey, sm);

    const outPan = Math.max(0, Math.min(255, Math.round(sm.pan)));
    const outTilt = Math.max(0, Math.min(255, Math.round(sm.tilt)));
    const outDim = isBlackout ? 0 : Math.max(0, Math.min(255, Math.round(sm.dim)));
    const outTubeDim = isBlackout ? 0 : Math.max(0, Math.min(255, Math.round(sm.tubeDim)));
    const outR = isBlackout ? 0 : Math.max(0, Math.min(255, Math.round(sm.r)));
    const outG = isBlackout ? 0 : Math.max(0, Math.min(255, Math.round(sm.g)));
    const outB = isBlackout ? 0 : Math.max(0, Math.min(255, Math.round(sm.b)));
    const outW = isBlackout ? 0 : Math.max(0, Math.min(255, Math.round(sm.w)));
    const isDark = outDim === 0;

    if (isArrayCh) {
      prof.channels.forEach((ch) => {
        const chIdx = baseAddr + (ch.index || 0);
        if (chIdx < 0 || chIdx >= 512) return;
        const role = ch.role || '';
        if (role === 'pan') targetUni[chIdx] = outPan;
        else if (role === 'tilt') targetUni[chIdx] = outTilt;
        else if (role === 'dimmer') targetUni[chIdx] = outDim;
        else if (role === 'shutter')
          targetUni[chIdx] = isDark
            ? 0
            : isBlinder || groupFlash || isHighlighted
              ? (rules.shutterOpen ?? 253)
              : shutterStrobe > 0
                ? shutterStrobe
                : ch.defaultValue || rules.shutterOpen || 255;
        else if (role === 'red') targetUni[chIdx] = outR;
        else if (role === 'green') targetUni[chIdx] = outG;
        else if (role === 'blue') targetUni[chIdx] = outB;
        else if (role === 'white') targetUni[chIdx] = outW;
        else if (role === 'color_wheel' && !isBlackout) {
          targetUni[chIdx] =
            latestConsoleState.worklightActive || isBlinder || groupFlash || isHighlighted
              ? (rules.colorWheelMap?.white ?? 0)
              : pickNearestColorWheelSlot(colorOverrideId, outR, outG, outB, rules.colorWheelMap);
        } else {
          targetUni[chIdx] = ch.defaultValue || 0;
        }
      });
    } else {
      // Object-map channels (1-based indices matching ultimo_show.granddas.json & defaultShowData.ts)
      const shutterOpenVal = rules.shutterOpen !== undefined ? rules.shutterOpen : 255;
      const shutterClosedVal = rules.shutterClosed !== undefined ? rules.shutterClosed : 0;

      writeChannelByte(targetUni, baseAddr, chMap.pan, outPan);
      writeChannelByte(targetUni, baseAddr, chMap.panFine, 0);
      writeChannelByte(targetUni, baseAddr, chMap.tilt, outTilt);
      writeChannelByte(targetUni, baseAddr, chMap.tiltFine, 0);
      writeChannelByte(targetUni, baseAddr, chMap.dimmer, outDim);

      if (chMap.shutter) {
        const val = isDark
          ? shutterClosedVal
          : isBlinder || groupFlash || isHighlighted
            ? shutterOpenVal
            : shutterStrobe > 0
              ? shutterStrobe
              : shutterOpenVal;
        writeChannelByte(targetUni, baseAddr, chMap.shutter, val);
      }
      if (chMap.strobe && chMap.strobe !== chMap.shutter) {
        writeChannelByte(targetUni, baseAddr, chMap.strobe, isDark ? 0 : shutterStrobe);
      }

      // Color mixing (including COB Blinder warm+cool: CH2 white, CH3 red/warm)
      writeChannelByte(targetUni, baseAddr, chMap.red, outR);
      writeChannelByte(targetUni, baseAddr, chMap.green, outG);
      writeChannelByte(targetUni, baseAddr, chMap.blue, outB);
      writeChannelByte(targetUni, baseAddr, chMap.white, outW);

      // Moving-head color wheel (Leahua Mini Beam 7R)
      if (chMap.colorWheel) {
        const wheelVal =
          isBlackout || mutedByHighlight || groupMuted
            ? 0
            : latestConsoleState.worklightActive || isBlinder || groupFlash || isHighlighted
              ? (rules.colorWheelMap?.white ?? 0)
              : pickNearestColorWheelSlot(colorOverrideId, outR, outG, outB, rules.colorWheelMap);
        writeChannelByte(targetUni, baseAddr, chMap.colorWheel, wheelVal);
      }

      // Optics: Prism / PrismRot / Focus / Gobo
      if (chMap.gobo) writeChannelByte(targetUni, baseAddr, chMap.gobo, 0);
      if (chMap.focus) writeChannelByte(targetUni, baseAddr, chMap.focus, 128);
      if (chMap.prism) {
        const usePrism = !isDark && prismActive && !latestConsoleState.worklightActive;
        writeChannelByte(
          targetUni,
          baseAddr,
          chMap.prism,
          usePrism ? (rules.prismOn ?? 191) : (rules.prismOff ?? 0)
        );
        if (chMap.prismRot) {
          writeChannelByte(
            targetUni,
            baseAddr,
            chMap.prismRot,
            usePrism ? (rules.prismRotCw ?? 160) : 0
          );
        }
      }

      // Strobo 2024 White Center Tube
      if (chMap.whiteTubeDimmer) {
        writeChannelByte(targetUni, baseAddr, chMap.whiteTubeDimmer, outTubeDim);
      }
      if (chMap.whiteTubeStrobe) {
        writeChannelByte(targetUni, baseAddr, chMap.whiteTubeStrobe, outTubeDim > 0 ? tubeStrobe : 0);
      }
    }
  });

  // Mirror Universe 1 to any unused universes on the 4-port Hahan SL04 box
  if (!hasFixInUni[2]) uniMap[2] = [...uniMap[1]];
  if (!hasFixInUni[3]) uniMap[3] = [...uniMap[1]];
  if (!hasFixInUni[4]) uniMap[4] = [...uniMap[1]];

  lastUniversesFrame = uniMap;
  return lastUniversesFrame;
}

setInterval(() => {
  const now = Date.now();
  if (now - lastFrameReceivedAt < 100) return; // console or mobile browser is actively streaming at 35-40Hz
  if (now - lastFrameReceivedAt > 1200) {
    // Headless Mini PC mode (no open browser / phone screen locked): run autonomous 30Hz DMX generator!
    evaluateAutonomousHeadlessDmx();
  }
  if (lastUniversesFrame) {
    sendUniversesToArtnet(lastUniversesFrame);
  }
}, 33);

let lastConsoleActivityAt = Date.now();

/**
 * Parses a Daslight 5 .dvc XML file and decompresses its <PATCHS DATA="..."> zlib block
 */
function parseDvcFile(filePath) {
  const xmlContent = fs.readFileSync(filePath, 'utf8');
  const match = xmlContent.match(/<PATCHS\s+DATA="([^"]+)"/);
  let patchXml = '';
  const fixtures = [];

  if (match && match[1]) {
    const rawBuf = Buffer.from(match[1], 'base64');
    // Skip 4-byte Big-Endian uncompressed length header used by Qt qCompress
    const inflated = zlib.inflateSync(rawBuf.subarray(4));
    patchXml = inflated.toString('utf8');

    // Parse each <FIXTURES> block which contains <SSLLIBRARY ...> and <FIXTURE ...>
    const fixturesBlocks = patchXml.split('</FIXTURES>');
    for (const block of fixturesBlocks) {
      const sslNameMatch = block.match(/SSLNAME="([^"]+)"/);
      const sslName = sslNameMatch ? sslNameMatch[1] : 'Generic/Fixture.ssl2';
      const nbChannelMatch = block.match(/SSLNBCHANNEL="(\d+)"/);
      const channelCount = nbChannelMatch ? parseInt(nbChannelMatch[1], 10) : 16;

      const fixtureRegex = /<FIXTURE\s+([^>]+)>/g;
      let fMatch;
      while ((fMatch = fixtureRegex.exec(block)) !== null) {
        const attrs = fMatch[1];
        const getAttr = (name) => {
          const m = attrs.match(new RegExp(`${name}="([^"]*)"`));
          return m ? m[1] : '';
        };
        const dasUid = getAttr('DASUID');
        if (!dasUid) continue;
        fixtures.push({
          dasUid,
          name: getAttr('NAME') || 'Fixture',
          index: parseInt(getAttr('INDEX') || '1', 10),
          address: parseInt(getAttr('ADDRESS') || '1', 10),
          universe: parseInt(getAttr('UNIVERS') || '0', 10) + 1, // Convert 0-based to 1-based UI
          posX: parseInt(getAttr('POSX') || '300', 10),
          posY: parseInt(getAttr('POSY') || '300', 10),
          sslName,
          channelCount,
        });
      }
    }
  }

  return {
    fileName: path.basename(filePath),
    filePath,
    fixtureCount: fixtures.length,
    fixtures,
  };
}

const requestHandler = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-GrandDas-Pin');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://127.0.0.1:${PORT}`);

  if (isLocalRequest(req) && parsedUrl.pathname.startsWith('/api/')) {
    lastConsoleActivityAt = Math.max(lastConsoleActivityAt, Date.now());
  }

  // SECURITY GATE: every /api/* call coming from another device on the Wi-Fi needs the remote PIN.
  // The web UI files themselves are served freely (the phone then shows a PIN screen).
  if (parsedUrl.pathname.startsWith('/api/') && !hasValidRemotePin(req, parsedUrl)) {
    res.writeHead(401, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, pinRequired: true, error: 'PIN de mando requerido' }));
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/status') {
    let brandCount = 0;
    try {
      if (fs.existsSync(SCAN_LIBRARY_PATH)) {
        brandCount = fs.readdirSync(SCAN_LIBRARY_PATH, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
      }
    } catch {}

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        ok: true,
        artnet: artnetConfig,
        nodes: Array.from(discoveredNodes.values()),
        lanIps: getLanAddresses(),
        remotePin: isLocalRequest(req) ? REMOTE_PIN : undefined,
        daslightInstalled: fs.existsSync(SCAN_LIBRARY_PATH),
        scanLibraryBrandCount: brandCount,
        aetherSync: aetherSyncLive,
        system: getSystemStatsSnapshot(),
      })
    );
    return;
  }

  // 1-Click Internet Update (from GitHub branch 'luces')
  if (req.method === 'POST' && parsedUrl.pathname === '/api/system-update') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        if (typeof payload.repoUrl === 'string' && payload.repoUrl.trim()) {
          updateRepoUrl = payload.repoUrl.trim();
        }
        if (typeof payload.branch === 'string' && payload.branch.trim()) {
          updateBranch = payload.branch.trim();
        }
        const rootDir = path.join(__dirname, '..');
        const hasGitDir = fs.existsSync(path.join(rootDir, '.git'));
        const safeBranch = /^[a-zA-Z0-9._/-]+$/.test(updateBranch) ? updateBranch : 'luces';
        const safeGit = 'git -c safe.directory="*"';
        const cmd = hasGitDir
          ? `${safeGit} remote set-url origin "${updateRepoUrl}" && ${safeGit} fetch origin ${safeBranch} && ${safeGit} reset --hard origin/${safeBranch}`
          : `${safeGit} init -b ${safeBranch} && ${safeGit} remote add origin "${updateRepoUrl}" && ${safeGit} fetch --depth=1 origin ${safeBranch} && ${safeGit} reset --hard origin/${safeBranch}`;

        exec(cmd, { cwd: rootDir, timeout: 120000 }, (err, stdout, stderr) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(
              JSON.stringify({
                ok: false,
                error: 'Error al actualizar: ' + (stderr || err.message || '').slice(0, 300),
              })
            );
            return;
          }
          lastUpdateAt = new Date().toISOString();
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              message: 'GrandDas DMX512 actualizado desde GitHub. Recarga la página.',
              lastUpdateAt,
              output: (stdout || '').slice(-300),
            })
          );
        });
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  // Change the remote PIN (only from the PC itself)
  if (req.method === 'POST' && parsedUrl.pathname === '/api/remote/pin') {
    if (!isLocalRequest(req)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'Solo desde el PC de la consola' }));
      return;
    }
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const next = String(JSON.parse(body).pin || '').trim();
        if (!/^\d{4,8}$/.test(next)) throw new Error('El PIN debe tener 4 a 8 números');
        REMOTE_PIN = next;
        if (!fs.existsSync(LOCAL_SHOWS_DIR)) fs.mkdirSync(LOCAL_SHOWS_DIR, { recursive: true });
        fs.writeFileSync(REMOTE_PIN_FILE, REMOTE_PIN, 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, remotePin: REMOTE_PIN, lanIps: getLanAddresses() }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/remote/state') {
    hydrateConsoleStateFromShow(getCachedShowData(), false);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        ok: true,
        state: latestConsoleState,
        lanIps: getLanAddresses(),
        artnet: {
          enabled: artnetConfig.enabled,
          targetIp: artnetConfig.targetIp,
          packetsSent: artnetConfig.packetsSent,
          hahanUsbAdapter: artnetConfig.hahanUsbAdapter,
          lastError: artnetConfig.lastError,
        },
        nodes: Array.from(discoveredNodes.values()),
        aetherSync: aetherSyncLive,
        system: getSystemStatsSnapshot(),
      })
    );
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/dmx/live') {
    const uni1 = Array.isArray(lastUniversesFrame?.[1]) ? lastUniversesFrame[1] : [];
    const activeChannels = [];
    for (let i = 0; i < uni1.length; i++) {
      if (uni1[i] > 0) activeChannels.push({ ch: i + 1, val: uni1[i] });
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        ok: true,
        headlessActive: Date.now() - lastFrameReceivedAt > 1200,
        activeChannels,
        universe1First160: uni1.slice(0, 160),
      })
    );
    return;
  }

  // List rotating show backups (newest first)
  if (req.method === 'GET' && parsedUrl.pathname === '/api/show/backups') {
    try {
      const list = fs.existsSync(BACKUP_DIR)
        ? fs
            .readdirSync(BACKUP_DIR)
            .filter((f) => f.endsWith('.granddas.json'))
            .sort()
            .reverse()
            .map((f) => {
              const st = fs.statSync(path.join(BACKUP_DIR, f));
              let fixtureCount = null;
              try {
                const parsed = JSON.parse(fs.readFileSync(path.join(BACKUP_DIR, f), 'utf8'));
                fixtureCount = Array.isArray(parsed.fixtures) ? parsed.fixtures.length : null;
              } catch {}
              return {
                file: f,
                savedAt: st.mtime.toISOString(),
                sizeKb: Math.round(st.size / 1024),
                fixtureCount,
              };
            })
        : [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, backups: list, dir: BACKUP_DIR }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  // Load one backup
  if (req.method === 'GET' && parsedUrl.pathname === '/api/show/backup') {
    try {
      const safe = path.basename(parsedUrl.searchParams.get('file') || '');
      const full = path.join(BACKUP_DIR, safe);
      if (!safe || !fs.existsSync(full)) throw new Error('Copia no encontrada');
      const show = JSON.parse(fs.readFileSync(full, 'utf8'));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, show, file: safe }));
    } catch (e) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  // Force an immediate backup of the current on-disk show (before risky actions)
  if (req.method === 'POST' && parsedUrl.pathname === '/api/show/backup-now') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const reason = (() => {
          try {
            return JSON.parse(body || '{}').reason;
          } catch {
            return 'manual';
          }
        })();
        if (!fs.existsSync(AUTOSAVE_FILE_PATH)) throw new Error('Aún no hay show guardado');
        const show = JSON.parse(fs.readFileSync(AUTOSAVE_FILE_PATH, 'utf8'));
        const file = writeShowBackup(show, reason || 'manual');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: Boolean(file), file }));
      } catch (e) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/show/autosave') {
    try {
      if (fs.existsSync(AUTOSAVE_FILE_PATH)) {
        const raw = fs.readFileSync(AUTOSAVE_FILE_PATH, 'utf8');
        const show = JSON.parse(raw);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, show, filePath: AUTOSAVE_FILE_PATH }));
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, notFound: true }));
      }
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  if (req.method === 'POST' && parsedUrl.pathname === '/api/show/autosave') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        if (!fs.existsSync(LOCAL_SHOWS_DIR)) {
          fs.mkdirSync(LOCAL_SHOWS_DIR, { recursive: true });
        }
        fs.writeFileSync(AUTOSAVE_FILE_PATH, JSON.stringify(parsed, null, 2), 'utf8');
        cachedShowData = parsed;
        try {
          cachedShowMtime = fs.statSync(AUTOSAVE_FILE_PATH).mtimeMs;
        } catch {
          cachedShowMtime = Date.now();
        }
        hydrateConsoleStateFromShow(parsed, false);
        let backupFile = null;
        if (Date.now() - lastBackupAt >= BACKUP_INTERVAL_MS) {
          backupFile = writeShowBackup(parsed, 'auto');
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, filePath: AUTOSAVE_FILE_PATH, backupFile }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'POST' && parsedUrl.pathname === '/api/remote/command') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const cmd = JSON.parse(body);
        if (cmd && cmd.type) {
          remoteCommandQueue.push({
            ...cmd,
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            ts: Date.now(),
          });
          if (remoteCommandQueue.length > 50) {
            remoteCommandQueue = remoteCommandQueue.slice(-50);
          }

          // Also update latestConsoleState immediately on the server so headless Mini PC mode
          // (without any desktop browser open) responds instantaneously to mobile button presses!
          if (cmd.type === 'macro_look') {
            latestConsoleState.activeMacroLookId = cmd.value;
            latestConsoleState.worklightActive = false;
            latestConsoleState.globalBlackout = false;
            latestConsoleState.autoShowRunning = false;
          } else if (cmd.type === 'worklight') {
            latestConsoleState.worklightActive = Boolean(cmd.value);
            if (latestConsoleState.worklightActive) {
              latestConsoleState.globalBlackout = false;
              latestConsoleState.autoShowRunning = false;
            }
          } else if (cmd.type === 'blackout') {
            latestConsoleState.globalBlackout = Boolean(cmd.value);
            if (latestConsoleState.globalBlackout) {
              latestConsoleState.worklightActive = false;
              latestConsoleState.autoShowRunning = false;
            }
          } else if (cmd.type === 'auto_show') {
            latestConsoleState.autoShowRunning = Boolean(cmd.value);
            if (latestConsoleState.autoShowRunning) {
              latestConsoleState.worklightActive = false;
              latestConsoleState.globalBlackout = false;
            }
          } else if (cmd.type === 'grand_master' && typeof cmd.value === 'number') {
            latestConsoleState.globalMaster = cmd.value;
          } else if (cmd.type === 'blinder') {
            latestConsoleState.blinderOverride = Boolean(cmd.value);
          } else if (cmd.type === 'strobe_mode') {
            latestConsoleState.strobeOverrideMode = cmd.value || 'off';
          } else if (cmd.type === 'freeze') {
            latestConsoleState.freezeOverride = Boolean(cmd.value);
          } else if (cmd.type === 'haze') {
            latestConsoleState.hazeBlastActive = Boolean(cmd.value);
          } else if (cmd.type === 'aether_sync') {
            latestConsoleState.aetherSyncEnabled = Boolean(cmd.value);
          } else if (cmd.type === 'aether_sync_blackout') {
            latestConsoleState.aetherSyncBlackout = Boolean(cmd.value);
          } else if (cmd.type === 'safe_strobe') {
            latestConsoleState.safeStrobe = Boolean(cmd.value);
          } else if (cmd.type === 'color') {
            latestConsoleState.activeColorId = cmd.value ?? null;
          } else if (cmd.type === 'position') {
            latestConsoleState.activePosId = cmd.value;
          } else if (cmd.type === 'move_fx') {
            if (VALID_MOVE_FX_IDS.has(cmd.value)) {
              latestConsoleState.activeMoveFxId = cmd.value;
            }
          } else if (cmd.type === 'move_fx_size' && typeof cmd.value === 'number') {
            latestConsoleState.moveFxSize = Math.max(0.15, Math.min(1.0, cmd.value));
          } else if (cmd.type === 'move_fx_speed' && typeof cmd.value === 'number') {
            latestConsoleState.moveFxSpeed = Math.max(0.3, Math.min(2.5, cmd.value));
          } else if (cmd.type === 'highlight_fixture') {
            latestConsoleState.highlightedFixtureId = cmd.fixtureId ?? null;
          } else if (
            cmd.type === 'group_dimmer' ||
            cmd.type === 'group_flash' ||
            cmd.type === 'group_solo' ||
            cmd.type === 'group_mute' ||
            cmd.type === 'calibrate_group'
          ) {
            const diskShow = getCachedShowData();
            hydrateConsoleStateFromShow(diskShow, false);
            if (!latestConsoleState.groupCalibrations || typeof latestConsoleState.groupCalibrations !== 'object') {
              latestConsoleState.groupCalibrations = {};
            }
            const gId = cmd.groupId;
            if (gId) {
              const curCal = latestConsoleState.groupCalibrations[gId] || {
                groupId: gId,
                masterDimmer: 1,
                blackout: false,
                flashActive: false,
                soloActive: false,
                panLeftDmx: 0,
                panRightDmx: 255,
                tiltFloorDmx: 0,
                tiltSkyDmx: 255,
                invertPanGroup: false,
                invertTiltGroup: false,
              };
              const nextCal = { ...curCal };
              if (cmd.type === 'group_dimmer' && typeof cmd.value === 'number') {
                nextCal.masterDimmer = Math.max(0, Math.min(1, cmd.value));
              } else if (cmd.type === 'group_flash') {
                nextCal.flashActive = Boolean(cmd.value);
              } else if (cmd.type === 'group_solo') {
                nextCal.soloActive = Boolean(cmd.value);
              } else if (cmd.type === 'group_mute') {
                nextCal.blackout = Boolean(cmd.value);
              } else if (cmd.type === 'calibrate_group' && cmd.field) {
                const f = cmd.field;
                if (f === 'invertPanGroup' || f === 'invertTiltGroup') {
                  nextCal[f] = typeof cmd.value === 'boolean' ? cmd.value : !nextCal[f];
                } else {
                  const delta = Number(cmd.delta) || 0;
                  const baseVal = Number(nextCal[f]) || 0;
                  nextCal[f] = Math.max(0, Math.min(255, Math.round(baseVal + delta)));
                }
              }
              latestConsoleState.groupCalibrations = {
                ...latestConsoleState.groupCalibrations,
                [gId]: nextCal,
              };
              if (cmd.type !== 'group_flash' && diskShow && typeof diskShow === 'object') {
                diskShow.groupCalibrations = JSON.parse(JSON.stringify(latestConsoleState.groupCalibrations));
                diskShow.savedAt = Date.now();
                try {
                  fs.writeFileSync(AUTOSAVE_FILE_PATH, JSON.stringify(diskShow, null, 2), 'utf8');
                  cachedShowData = diskShow;
                  cachedShowMtime = fs.statSync(AUTOSAVE_FILE_PATH).mtimeMs;
                } catch {}
              }
            }
          } else if (
            cmd.type === 'update_fixture_patch' ||
            cmd.type === 'batch_patch_group' ||
            cmd.type === 'add_fixture' ||
            cmd.type === 'delete_fixture' ||
            cmd.type === 'apply_rig_preset'
          ) {
            const diskShow = getCachedShowData();
            let curFixtures = Array.isArray(latestConsoleState.fixtures) && latestConsoleState.fixtures.length > 0
              ? [...latestConsoleState.fixtures]
              : Array.isArray(diskShow?.fixtures)
                ? [...diskShow.fixtures]
                : [];
            const curProfiles = Array.isArray(latestConsoleState.profiles) && latestConsoleState.profiles.length > 0
              ? latestConsoleState.profiles
              : Array.isArray(diskShow?.profiles)
                ? diskShow.profiles
                : [];

            if (cmd.type === 'update_fixture_patch' && cmd.fixtureId && cmd.patch) {
              curFixtures = curFixtures.map((f) =>
                f.id === cmd.fixtureId ? { ...f, ...cmd.patch } : f
              );
            } else if (
              cmd.type === 'batch_patch_group' &&
              cmd.groupId &&
              typeof cmd.universe === 'number' &&
              typeof cmd.startAddress === 'number'
            ) {
              const targetUni = Math.max(1, Math.min(4, Math.round(cmd.universe)));
              let nextAddr = Math.max(1, Math.min(512, Math.round(cmd.startAddress)));
              curFixtures = curFixtures.map((f) => {
                if (f.groupId !== cmd.groupId) return f;
                const nextProfId = cmd.profileId || f.profileId;
                const prof = curProfiles.find((p) => p.id === nextProfId);
                const chCount = prof && prof.channelCount ? prof.channelCount : 16;
                const assignedAddr = Math.min(512, nextAddr);
                nextAddr = Math.min(512, assignedAddr + chCount);
                return {
                  ...f,
                  profileId: nextProfId,
                  universe: targetUni,
                  address: assignedAddr,
                };
              });
            } else if (cmd.type === 'add_fixture' && cmd.fixture) {
              curFixtures.push(cmd.fixture);
            } else if (cmd.type === 'delete_fixture' && cmd.fixtureId) {
              curFixtures = curFixtures.filter((f) => f.id !== cmd.fixtureId);
            } else if (cmd.type === 'apply_rig_preset' && Array.isArray(cmd.fixtures) && cmd.fixtures.length > 0) {
              if (diskShow && typeof diskShow === 'object') {
                writeShowBackup(diskShow, 'remote_rig_preset');
              }
              curFixtures = JSON.parse(JSON.stringify(cmd.fixtures));
              latestConsoleState.highlightedFixtureId = null;
            }

            const counts = {};
            curFixtures = curFixtures.map((f) => {
              const idx = counts[f.groupId] || 0;
              counts[f.groupId] = idx + 1;
              return { ...f, orderInGroup: idx };
            });

            latestConsoleState.fixtures = curFixtures;
            if (diskShow && typeof diskShow === 'object') {
              diskShow.fixtures = curFixtures;
              diskShow.savedAt = Date.now();
              try {
                fs.writeFileSync(AUTOSAVE_FILE_PATH, JSON.stringify(diskShow, null, 2), 'utf8');
                cachedShowData = diskShow;
              } catch {}
            }
          }
          latestConsoleState.updatedAt = Date.now();
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, queued: remoteCommandQueue.length, state: latestConsoleState }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'POST' && parsedUrl.pathname === '/api/artnet/config') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const next = JSON.parse(body);
        artnetConfig = { ...artnetConfig, ...next };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, artnet: artnetConfig }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'POST' && parsedUrl.pathname === '/api/artnet/poll') {
    sendArtPollPacket();
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          ok: true,
          nodes: Array.from(discoveredNodes.values()),
          artnet: artnetConfig,
        })
      );
    }, 350);
    return;
  }

  if (req.method === 'POST' && parsedUrl.pathname === '/api/artnet/frame') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const now = Date.now();
        const isRemoteSource = payload.source === 'remote';
        const desktopConsoleIsActive = now - lastConsoleFrameAt < 1200;

        // If a desktop console is actively running, ignore frames sent from mobile 'remote'
        // so they don't fight; if NO desktop console is open (headless Mini PC), mobile 'remote' drives the lights!
        if (isRemoteSource && desktopConsoleIsActive) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              skippedByActiveConsole: true,
              packetsSent: artnetConfig.packetsSent,
            })
          );
          return;
        }

        if (!isRemoteSource) {
          lastConsoleFrameAt = now;
        }

        if (payload.remoteState) {
          latestConsoleState = {
            ...latestConsoleState,
            ...payload.remoteState,
            updatedAt: now,
          };
        }
        const commandsToFlush =
          !isRemoteSource && remoteCommandQueue.length > 0
            ? remoteCommandQueue.splice(0, remoteCommandQueue.length)
            : [];

        if (!artnetConfig.enabled) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              skipped: true,
              remoteCommands: commandsToFlush,
              lanIps: getLanAddresses(),
            })
          );
          return;
        }
        const universes = payload.universes || {};
        lastUniversesFrame = universes;
        lastFrameReceivedAt = now;
        sendUniversesToArtnet(universes);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            ok: true,
            packetsSent: artnetConfig.packetsSent,
            hahanUsbAdapter: artnetConfig.hahanUsbAdapter,
            nodes: Array.from(discoveredNodes.values()),
            remoteCommands: commandsToFlush,
            lanIps: getLanAddresses(),
          })
        );
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/daslight/brands') {
    try {
      const dirs = fs.existsSync(SCAN_LIBRARY_PATH)
        ? fs
            .readdirSync(SCAN_LIBRARY_PATH, { withFileTypes: true })
            .filter((d) => d.isDirectory())
            .map((d) => d.name)
        : [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, brands: dirs }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/daslight/fixtures') {
    const brand = parsedUrl.searchParams.get('brand') || '_Generic';
    try {
      const safeBrand = path.basename(brand);
      const brandDir = path.join(SCAN_LIBRARY_PATH, safeBrand);
      const files = fs.existsSync(brandDir)
        ? fs
            .readdirSync(brandDir)
            .filter((f) => f.toLowerCase().endsWith('.ssl2'))
            .map((f) => ({
              name: f.replace(/\.ssl2$/i, ''),
              fileName: f,
              sslPath: `${safeBrand}/${f}`,
            }))
        : [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, brand: safeBrand, fixtures: files }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/daslight/shows') {
    try {
      const seenPaths = new Set();
      const files = [];
      for (const dir of EXTRA_SHOW_DIRS) {
        if (!fs.existsSync(dir)) continue;
        try {
          const entries = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.dvc'));
          for (const f of entries) {
            const full = path.join(dir, f);
            if (seenPaths.has(full.toLowerCase())) continue;
            seenPaths.add(full.toLowerCase());
            const stat = fs.statSync(full);
            files.push({
              fileName: f,
              filePath: full,
              sizeBytes: stat.size,
              modifiedAt: stat.mtime,
            });
          }
        } catch {}
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, shows: files }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/daslight/extract-ssl-profiles') {
    try {
      const foundProfiles = new Map();
      for (const dir of EXTRA_SHOW_DIRS) {
        if (!fs.existsSync(dir)) continue;
        try {
          const dvcFiles = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.dvc'));
          for (const f of dvcFiles) {
            try {
              const xmlContent = fs.readFileSync(path.join(dir, f), 'utf8');
              const m = xmlContent.match(/<PATCHS\s+DATA="([^"]+)"/);
              if (m && m[1]) {
                const rawBuf = Buffer.from(m[1], 'base64');
                const patchXml = zlib.inflateSync(rawBuf.subarray(4)).toString('utf8');
                const sslRegex = /<SSLLIBRARY\s+[\s\S]*?<\/SSLLIBRARY>/g;
                let sm;
                while ((sm = sslRegex.exec(patchXml)) !== null) {
                  const sslXml = sm[0];
                  const nameMatch = sslXml.match(/SSLNAME="([^"]+)"/);
                  const sslName = nameMatch ? nameMatch[1] : 'Custom.ssl2';
                  if (!foundProfiles.has(sslName)) {
                    foundProfiles.set(sslName, {
                      sslName,
                      sourceFile: f,
                      sslXml,
                    });
                  }
                }
              }
            } catch {}
          }
        } catch {}
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, sslProfiles: Array.from(foundProfiles.values()) }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  if (req.method === 'GET' && parsedUrl.pathname === '/api/daslight/parse-show') {
    const fileParam = parsedUrl.searchParams.get('file') || '';
    try {
      let fullPath = fileParam;
      if (!fs.existsSync(fullPath)) {
        const safeFile = path.basename(fileParam);
        for (const dir of EXTRA_SHOW_DIRS) {
          const candidate = path.join(dir, safeFile);
          if (fs.existsSync(candidate)) {
            fullPath = candidate;
            break;
          }
        }
      }
      if (!fs.existsSync(fullPath)) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Archivo .dvc no encontrado' }));
        return;
      }
      const parsed = parseDvcFile(fullPath);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, show: parsed }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  // Serve compiled production frontend from dist/ (so http://localhost:5175 works 24/7 in a single unified server!)
  const distDir = path.join(__dirname, '..', 'dist');
  if (req.method === 'GET' && fs.existsSync(distDir)) {
    let relPath = parsedUrl.pathname === '/' ? 'index.html' : parsedUrl.pathname.replace(/^\/+/, '');
    let candidate = path.join(distDir, relPath);
    if (!fs.existsSync(candidate) || fs.statSync(candidate).isDirectory()) {
      candidate = path.join(distDir, 'index.html');
    }
    if (fs.existsSync(candidate)) {
      const ext = path.extname(candidate).toLowerCase();
      const mimeMap = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.webmanifest': 'application/manifest+json; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.png': 'image/png',
        '.ico': 'image/x-icon',
      };
      res.writeHead(200, {
        'Content-Type': mimeMap[ext] || 'application/octet-stream',
        // index.html must never be cached (otherwise an old page could point to deleted assets after
        // an update); hashed assets in /assets can be cached forever.
        'Cache-Control':
          ext === '.html' || ext === '.webmanifest'
            ? 'no-cache, no-store, must-revalidate'
            : candidate.includes(`${path.sep}assets${path.sep}`)
              ? 'public, max-age=31536000, immutable'
              : 'no-cache',
      });
      res.end(fs.readFileSync(candidate));
      return;
    }
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: false, error: 'Not found' }));
};

const server3000 = http.createServer(requestHandler);
const server3031 = http.createServer(requestHandler);
const server5175 = http.createServer(requestHandler);

server3000.on('error', () => {});
server3000.listen(3000, '0.0.0.0', () => {
  console.log(`[GrandDas Production Console] Ready 24/7 on http://localhost:3000`);
});

server3031.on('error', () => {});
server3031.listen(PORT, '0.0.0.0', () => {
  console.log(`[GrandDas Art-Net & Daslight Bridge] API + UI on http://127.0.0.1:${PORT}`);
});

server5175.on('error', () => {});
server5175.listen(5175, '0.0.0.0', () => {
  console.log(`[GrandDas Production Console] Ready 24/7 on http://localhost:5175`);
  console.log(`[Art-Net UDP] Ready to transmit DMX512 to ${artnetConfig.targetIp}:${artnetConfig.port}`);
});
