#!/usr/bin/env python3
"""
AETHER-VJ Loop Library Analyzer & Contact-Sheet Extractor
========================================================
Scans a local folder (recursively) of hundreds or thousands of VJ video loops and produces
a compact, offline analysis kit (~80-120 KB per loop instead of gigabytes of video):

  <out>/
    sheets/0001_slug.jpg      3x2 6-frame contact sheet (960x360) for every loop
    mosaics/mosaic_001.jpg    5x5 (25 loops/image) overview sheets for fast AI/human triage
    catalog.json              Duration, resolution, motion, dark/LED score & dominant colors
    galeria.html              100% offline visual selector to star favorites & export favoritos.json

Usage:
  python scripts/extract_loop_sheets.py "D:\\VJ_Loops" --out "./loop_sheets_out"
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import math
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

try:
    from PIL import Image, ImageChops, ImageDraw, ImageStat  # type: ignore

    HAS_PIL = True
except ImportError:
    HAS_PIL = False

try:
    import cv2  # type: ignore

    HAS_CV2 = True
except ImportError:
    HAS_CV2 = False


VIDEO_EXTS = {
    ".mp4",
    ".mov",
    ".mkv",
    ".avi",
    ".webm",
    ".m4v",
    ".wmv",
    ".mpg",
    ".mpeg",
    ".flv",
}

FRAME_W = 320
FRAME_H = 180
SAMPLE_PCTS = (0.08, 0.24, 0.40, 0.56, 0.72, 0.88)


def find_ffmpeg_bins() -> tuple[str | None, str | None]:
    """Locate ffmpeg and ffprobe executables on PATH, imageio_ffmpeg, or common Windows dirs."""
    ffmpeg = shutil.which("ffmpeg")
    ffprobe = shutil.which("ffprobe")

    if not ffmpeg:
        try:
            import imageio_ffmpeg  # type: ignore

            ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
        except Exception:
            pass

    if os.name == "nt" and not ffmpeg:
        candidates = [
            Path(os.environ.get("ProgramFiles", "C:\\Program Files")) / "ffmpeg" / "bin" / "ffmpeg.exe",
            Path("C:\\ffmpeg\\bin\\ffmpeg.exe"),
            Path.home() / "scoop" / "shims" / "ffmpeg.exe",
        ]
        for cand in candidates:
            if cand.exists():
                ffmpeg = str(cand)
                probe_cand = cand.with_name("ffprobe.exe")
                if not ffprobe and probe_cand.exists():
                    ffprobe = str(probe_cand)
                break

    if ffmpeg and not ffprobe:
        sibling = Path(ffmpeg).with_name("ffprobe.exe" if os.name == "nt" else "ffprobe")
        if sibling.exists():
            ffprobe = str(sibling)

    return ffmpeg, ffprobe


def slugify(text: str, max_len: int = 44) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9_-]+", "_", text).strip("_").lower()
    return (cleaned or "loop")[:max_len]


def probe_video_ffprobe(ffprobe: str | None, video_path: Path) -> dict[str, Any]:
    """Return duration (sec), width, height using ffprobe or fallback defaults."""
    info: dict[str, Any] = {"duration": 8.0, "width": 0, "height": 0, "probed": False}
    if not ffprobe:
        return info
    cmd = [
        ffprobe,
        "-v",
        "error",
        "-select_streams",
        "v:0",
        "-show_entries",
        "stream=width,height,duration:format=duration",
        "-of",
        "json",
        str(video_path),
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=15)
        if res.returncode == 0 and res.stdout.strip():
            data = json.loads(res.stdout)
            streams = data.get("streams") or []
            fmt = data.get("format") or {}
            if streams:
                st = streams[0]
                info["width"] = int(st.get("width") or 0)
                info["height"] = int(st.get("height") or 0)
                dur = st.get("duration") or fmt.get("duration")
            else:
                dur = fmt.get("duration")
            if dur is not None:
                d_val = float(dur)
                if math.isfinite(d_val) and d_val > 0.05:
                    info["duration"] = d_val
                    info["probed"] = True
    except Exception:
        pass
    return info


def extract_6_frames_ffmpeg(ffmpeg: str, video_path: Path, duration: float) -> list[Any]:
    """Extract 6 RGB 320x180 PIL Images from video_path using fast seek."""
    frames: list[Any] = []
    expected_bytes = FRAME_W * FRAME_H * 3
    vf = f"scale={FRAME_W}:{FRAME_H}:force_original_aspect_ratio=decrease,pad={FRAME_W}:{FRAME_H}:(ow-iw)/2:(oh-ih)/2:black"

    for pct in SAMPLE_PCTS:
        ts = max(0.0, duration * pct)
        cmd = [
            ffmpeg,
            "-hide_banner",
            "-loglevel",
            "error",
            "-ss",
            f"{ts:.3f}",
            "-i",
            str(video_path),
            "-frames:v",
            "1",
            "-vf",
            vf,
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-",
        ]
        try:
            proc = subprocess.run(cmd, capture_output=True, timeout=20)
            if proc.returncode == 0 and len(proc.stdout) >= expected_bytes:
                img = Image.frombytes("RGB", (FRAME_W, FRAME_H), proc.stdout[:expected_bytes])
                frames.append(img)
                continue
        except Exception:
            pass
        if frames:
            frames.append(frames[-1].copy())
        else:
            frames.append(Image.new("RGB", (FRAME_W, FRAME_H), (0, 0, 0)))

    return frames


def extract_6_frames_cv2(video_path: Path) -> tuple[list[Any], dict[str, Any]]:
    """Fallback frame extraction using OpenCV if ffmpeg is unavailable."""
    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise RuntimeError(f"Could not open video: {video_path}")
    try:
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        total_frames = max(1, int(cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0))
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) or 0)
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) or 0)
        duration = total_frames / max(fps, 1.0)
        frames: list[Any] = []
        for pct in SAMPLE_PCTS:
            idx = min(total_frames - 1, max(0, int(total_frames * pct)))
            cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
            ok, bgr = cap.read()
            if ok and bgr is not None:
                rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
                pil_img = Image.fromarray(rgb)
                pil_img.thumbnail((FRAME_W, FRAME_H))
                canvas = Image.new("RGB", (FRAME_W, FRAME_H), (0, 0, 0))
                canvas.paste(pil_img, ((FRAME_W - pil_img.width) // 2, (FRAME_H - pil_img.height) // 2))
                frames.append(canvas)
            elif frames:
                frames.append(frames[-1].copy())
            else:
                frames.append(Image.new("RGB", (FRAME_W, FRAME_H), (0, 0, 0)))
        return frames, {"duration": round(duration, 2), "width": width, "height": height, "probed": True}
    finally:
        cap.release()


def compute_visual_metrics(frames: list[Any]) -> dict[str, Any]:
    """Compute luma, black ratio (LED friendliness), saturation, motion delta & dominant hex colors."""
    if not frames or not HAS_PIL:
        return {
            "meanLuma": 0.0,
            "blackRatio": 0.0,
            "meanSat": 0.0,
            "motionScore": 0.0,
            "dominantHex": ["#00f0ff"],
        }

    mid = frames[len(frames) // 2]
    gray = mid.convert("L")
    hist = gray.histogram()
    total_px = max(1, mid.width * mid.height)
    mean_luma = round(sum(i * c for i, c in enumerate(hist)) / (total_px * 255.0), 3)
    black_ratio = round(sum(hist[:26]) / total_px, 3)  # Pixels below ~10% brightness

    hsv = mid.convert("HSV")
    sat_stat = ImageStat.Stat(hsv)
    mean_sat = round((sat_stat.mean[1] / 255.0), 3)

    # Frame-to-frame difference gives a quick motion intensity index (0.0 .. 1.0)
    diffs: list[float] = []
    for i in range(len(frames) - 1):
        delta = ImageChops.difference(frames[i], frames[i + 1])
        d_mean = sum(ImageStat.Stat(delta).mean) / (3.0 * 255.0)
        diffs.append(d_mean)
    motion_score = round(min(1.0, (sum(diffs) / max(1, len(diffs))) * 3.5), 3)

    # Dominant non-black accent colors
    small = mid.resize((64, 36)).quantize(colors=8, method=Image.Quantize.MEDIANCUT).convert("RGB")
    colors = sorted(small.getcolors(64 * 36) or [], key=lambda x: x[0], reverse=True)
    hex_list: list[str] = []
    for _, rgb in colors:
        if max(rgb) >= 32:
            hex_list.append(f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}")
        if len(hex_list) >= 3:
            break
    if not hex_list:
        hex_list = ["#111118"]

    return {
        "meanLuma": mean_luma,
        "blackRatio": black_ratio,
        "meanSat": mean_sat,
        "motionScore": motion_score,
        "dominantHex": hex_list,
    }


def build_contact_sheet(frames: list[Any], out_path: Path, title_label: str) -> None:
    """Assemble 6 320x180 frames into a crisp 960x360 3x2 JPG contact sheet."""
    sheet = Image.new("RGB", (FRAME_W * 3, FRAME_H * 2), (8, 10, 16))
    for idx, im in enumerate(frames[:6]):
        col = idx % 3
        row = idx // 3
        sheet.paste(im, (col * FRAME_W, row * FRAME_H))

    draw = ImageDraw.Draw(sheet)
    # Subtle 1px grid divider + small top-left badge
    draw.line([(FRAME_W, 0), (FRAME_W, FRAME_H * 2)], fill=(28, 34, 48), width=1)
    draw.line([(FRAME_W * 2, 0), (FRAME_W * 2, FRAME_H * 2)], fill=(28, 34, 48), width=1)
    draw.line([(0, FRAME_H), (FRAME_W * 3, FRAME_H)], fill=(28, 34, 48), width=1)
    badge_w = min(FRAME_W * 3 - 8, max(90, len(title_label) * 7 + 16))
    draw.rectangle([(4, 4), (badge_w, 22)], fill=(6, 9, 15))
    draw.text((10, 8), title_label[:90], fill=(0, 240, 255))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, format="JPEG", quality=86, optimize=True)


def extract_sheet_ffmpeg_only(ffmpeg: str, video_path: Path, duration: float, out_path: Path) -> None:
    """Pure-ffmpeg 3x2 sheet fallback if Pillow is not installed."""
    interval = max(0.25, duration / 6.2)
    vf = (
        f"fps=1/{interval:.3f},"
        f"scale={FRAME_W}:{FRAME_H}:force_original_aspect_ratio=decrease,"
        f"pad={FRAME_W}:{FRAME_H}:(ow-iw)/2:(oh-ih)/2:black,"
        "tile=3x2"
    )
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        ffmpeg,
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-i",
        str(video_path),
        "-vf",
        vf,
        "-frames:v",
        "1",
        "-q:v",
        "4",
        str(out_path),
    ]
    res = subprocess.run(cmd, capture_output=True, timeout=30)
    if res.returncode != 0 or not out_path.exists():
        raise RuntimeError(res.stderr.decode("utf-8", errors="ignore")[:240] or "ffmpeg tile failed")


def build_mosaics(entries: list[dict[str, Any]], out_dir: Path, grid_n: int) -> list[str]:
    """Generate NxN overview mosaics (default 5x5 = 25 loops per image) using middle frame of each sheet."""
    if not HAS_PIL or not entries:
        return []

    mosaics_dir = out_dir / "mosaics"
    mosaics_dir.mkdir(parents=True, exist_ok=True)
    tile_w, tile_h = FRAME_W, FRAME_H
    per_page = grid_n * grid_n
    mosaic_paths: list[str] = []

    for page_idx in range(0, len(entries), per_page):
        chunk = entries[page_idx : page_idx + per_page]
        canvas = Image.new("RGB", (tile_w * grid_n, tile_h * grid_n), (8, 10, 16))
        draw = ImageDraw.Draw(canvas)

        for i, item in enumerate(chunk):
            sheet_file = out_dir / item["sheetPath"]
            if not sheet_file.exists():
                continue
            r = i // grid_n
            c = i % grid_n
            x0, y0 = c * tile_w, r * tile_h
            with Image.open(sheet_file) as sh:
                # Crop top-middle frame (frame index 1 = 24% into clip) for cleaner non-badge thumb
                crop_box = (FRAME_W, 0, FRAME_W * 2, FRAME_H) if sh.width >= FRAME_W * 2 else (0, 0, tile_w, tile_h)
                thumb = sh.crop(crop_box).resize((tile_w, tile_h))
                canvas.paste(thumb, (x0, y0))

            label = f"#{item['id']} {item['name'][:26]}"
            draw.rectangle([(x0 + 3, y0 + tile_h - 20), (x0 + tile_w - 3, y0 + tile_h - 3)], fill=(6, 8, 14))
            draw.text((x0 + 8, y0 + tile_h - 16), label, fill=(240, 246, 255))
            draw.rectangle([(x0, y0), (x0 + tile_w - 1, y0 + tile_h - 1)], outline=(30, 38, 52), width=1)

        page_num = (page_idx // per_page) + 1
        rel_name = f"mosaics/mosaic_{page_num:03d}.jpg"
        canvas.save(out_dir / rel_name, format="JPEG", quality=86, optimize=True)
        mosaic_paths.append(rel_name)

    return mosaic_paths


def build_gallery_html(catalog: dict[str, Any], out_path: Path) -> None:
    """Write a zero-dependency offline interactive HTML gallery to review, favorite & export loops."""
    safe_json = json.dumps(catalog, ensure_ascii=False).replace("</script>", "<\\/script>")
    html = f"""<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AETHER-VJ · Selector de Loops ({catalog['totalLoops']})</title>
  <style>
    :root {{
      --bg: #07090f; --panel: #101522; --card: #131a29; --border: #253049;
      --cyan: #00f0ff; --amber: #ffab00; --green: #00e676; --rose: #ff3b6b; --text: #eef3ff; --muted: #8a99b8;
    }}
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: var(--bg); color: var(--text); }}
    header {{
      position: sticky; top: 0; z-index: 20; background: rgba(7,9,15,0.95); backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border); padding: 12px 16px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;
    }}
    .brand {{ font-weight: 900; font-size: 14px; letter-spacing: .04em; color: var(--cyan); }}
    .stats {{ font-size: 12px; color: var(--muted); font-family: monospace; }}
    .controls {{ display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 12px 16px; background: var(--panel); border-bottom: 1px solid var(--border); }}
    input, select, button {{
      background: #0b0f1a; color: var(--text); border: 1px solid var(--border); border-radius: 6px; padding: 8px 10px; font-size: 12px; font-weight: 700;
    }}
    button {{ cursor: pointer; }}
    button:hover {{ border-color: var(--cyan); }}
    .btn-fav.active {{ background: rgba(255,171,0,0.22); border-color: var(--amber); color: var(--amber); }}
    .btn-rej.active {{ background: rgba(255,59,107,0.22); border-color: var(--rose); color: var(--rose); }}
    .btn-primary {{ background: rgba(0,240,255,0.16); border-color: var(--cyan); color: var(--cyan); }}
    .btn-green {{ background: rgba(0,230,118,0.16); border-color: var(--green); color: var(--green); }}
    .grid {{
      display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 14px; padding: 16px;
    }}
    .card {{
      background: var(--card); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; display: flex; flex-direction: column;
      transition: border-color .15s, opacity .15s;
    }}
    .card.is-fav {{ border-color: var(--amber); box-shadow: 0 0 0 1px rgba(255,171,0,0.35); }}
    .card.is-rej {{ opacity: 0.42; border-color: rgba(255,59,107,0.45); }}
    .card img {{ width: 100%; aspect-ratio: 960/360; object-fit: cover; display: block; background: #000; cursor: zoom-in; }}
    .meta {{ padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }}
    .row {{ display: flex; justify-content: space-between; align-items: center; gap: 8px; }}
    .title {{ font-size: 12px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
    .sub {{ font-size: 11px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
    .swatches {{ display: flex; gap: 4px; }}
    .swatch {{ width: 12px; height: 12px; border-radius: 3px; border: 1px solid rgba(255,255,255,.25); }}
    .actions {{ display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 4px; }}
    #modal {{
      position: fixed; inset: 0; background: rgba(0,0,0,0.88); display: none; align-items: center; justify-content: center; z-index: 50; padding: 20px;
    }}
    #modal img {{ max-width: 96vw; max-height: 85vh; border: 1px solid var(--cyan); border-radius: 8px; }}
    .pager {{ display: flex; justify-content: center; gap: 10px; padding: 14px 16px 28px; align-items: center; }}
  </style>
</head>
<body>
  <header>
    <div>
      <div class="brand">AETHER-VJ // SELECTOR VISUAL DE LOOPS</div>
      <div class="stats" id="statsBar">Cargando catálogo...</div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn-green" id="btnExport">💾 Descargar favoritos.json</button>
      <button class="btn-primary" id="btnCopyPrompt">📋 Copiar resumen para Antigravity</button>
    </div>
  </header>

  <section class="controls">
    <input id="searchBox" type="search" placeholder="Buscar nombre o carpeta..." style="min-width:210px" />
    <select id="folderFilter"><option value="">📁 Todas las carpetas</option></select>
    <select id="statusFilter">
      <option value="all">👁 Ver todos</option>
      <option value="fav">⭐ Solo Favoritos</option>
      <option value="pending">⏳ Pendientes</option>
      <option value="rej">❌ Descartados</option>
    </select>
    <select id="sortMode">
      <option value="id">Orden por ID</option>
      <option value="motion">Más movimiento</option>
      <option value="led">Más fondo negro (LED)</option>
      <option value="sat">Más colorido</option>
    </select>
  </section>

  <main class="grid" id="grid"></main>
  <div class="pager" id="pager"></div>
  <div id="modal"><img id="modalImg" src="" alt="Preview" /></div>

  <script id="catalog-data" type="application/json">{safe_json}</script>
  <script>
    const catalog = JSON.parse(document.getElementById('catalog-data').textContent);
    const STORAGE_KEY = 'aether_loop_triage_v1_' + (catalog.rootName || 'default');
    let marks = {{}};
    try {{ marks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{{}}'); }} catch {{ marks = {{}}; }}

    const folderSel = document.getElementById('folderFilter');
    const folders = Array.from(new Set(catalog.loops.map(l => l.folder))).sort();
    folders.forEach(f => {{
      const opt = document.createElement('option');
      opt.value = f;
      opt.textContent = '📁 ' + (f || '(raíz)');
      folderSel.appendChild(opt);
    }});

    const PAGE_SIZE = 60;
    let curPage = 0;

    function saveMarks() {{
      localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
      updateStats();
    }}

    function updateStats() {{
      const favs = catalog.loops.filter(l => marks[l.id] === 'fav').length;
      const rejs = catalog.loops.filter(l => marks[l.id] === 'rej').length;
      document.getElementById('statsBar').textContent =
        `Total: ${{catalog.loops.length}} loops | ⭐ Favoritos: ${{favs}} | ❌ Descartados: ${{rejs}} | Mosaicos: ${{(catalog.mosaics || []).length}}`;
    }}

    function getFiltered() {{
      const q = document.getElementById('searchBox').value.trim().toLowerCase();
      const folder = folderSel.value;
      const st = document.getElementById('statusFilter').value;
      const sort = document.getElementById('sortMode').value;

      const list = catalog.loops.filter(l => {{
        if (folder && l.folder !== folder) return false;
        if (q && !(l.name.toLowerCase().includes(q) || l.relPath.toLowerCase().includes(q))) return false;
        const m = marks[l.id] || 'pending';
        if (st !== 'all' && m !== st) return false;
        return true;
      }});

      if (sort === 'motion') list.sort((a, b) => (b.motionScore || 0) - (a.motionScore || 0));
      else if (sort === 'led') list.sort((a, b) => (b.blackRatio || 0) - (a.blackRatio || 0));
      else if (sort === 'sat') list.sort((a, b) => (b.meanSat || 0) - (a.meanSat || 0));
      else list.sort((a, b) => a.id.localeCompare(b.id));
      return list;
    }}

    function render() {{
      updateStats();
      const list = getFiltered();
      const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
      if (curPage >= totalPages) curPage = totalPages - 1;
      const slice = list.slice(curPage * PAGE_SIZE, (curPage + 1) * PAGE_SIZE);

      const grid = document.getElementById('grid');
      grid.innerHTML = '';
      slice.forEach(item => {{
        const st = marks[item.id] || 'pending';
        const card = document.createElement('article');
        card.className = 'card' + (st === 'fav' ? ' is-fav' : st === 'rej' ? ' is-rej' : '');
        const swatches = (item.dominantHex || []).map(h => `<span class="swatch" style="background:${{h}}"></span>`).join('');
        card.innerHTML = `
          <img src="${{item.sheetPath}}" alt="${{item.name}}" loading="lazy" />
          <div class="meta">
            <div class="row">
              <div class="title" title="${{item.relPath}}">#${{item.id}} · ${{item.name}}</div>
              <div class="swatches">${{swatches}}</div>
            </div>
            <div class="sub">📁 ${{item.folder || 'raíz'}} · ${{item.duration}}s · Mov ${{Math.round((item.motionScore||0)*100)}}% · Negro ${{Math.round((item.blackRatio||0)*100)}}%</div>
            <div class="actions">
              <button type="button" class="btn-fav ${{st === 'fav' ? 'active' : ''}}">⭐ Favorito</button>
              <button type="button" class="btn-rej ${{st === 'rej' ? 'active' : ''}}">❌ Descartar</button>
            </div>
          </div>`;
        card.querySelector('img').onclick = () => {{
          document.getElementById('modalImg').src = item.sheetPath;
          document.getElementById('modal').style.display = 'flex';
        }};
        card.querySelector('.btn-fav').onclick = () => {{
          marks[item.id] = (marks[item.id] === 'fav') ? 'pending' : 'fav';
          saveMarks(); render();
        }};
        card.querySelector('.btn-rej').onclick = () => {{
          marks[item.id] = (marks[item.id] === 'rej') ? 'pending' : 'rej';
          saveMarks(); render();
        }};
        grid.appendChild(card);
      }});

      const pager = document.getElementById('pager');
      pager.innerHTML = '';
      if (totalPages > 1) {{
        const prev = document.createElement('button');
        prev.textContent = '⬅ Anterior';
        prev.disabled = curPage === 0;
        prev.onclick = () => {{ curPage--; render(); window.scrollTo(0, 0); }};
        const info = document.createElement('span');
        info.className = 'stats';
        info.textContent = `Página ${{curPage + 1}} / ${{totalPages}} (${{list.length}} resultados)`;
        const next = document.createElement('button');
        next.textContent = 'Siguiente ➡';
        next.disabled = curPage >= totalPages - 1;
        next.onclick = () => {{ curPage++; render(); window.scrollTo(0, 0); }};
        pager.append(prev, info, next);
      }}
    }}

    document.getElementById('modal').onclick = () => {{ document.getElementById('modal').style.display = 'none'; }};
    ['searchBox', 'folderFilter', 'statusFilter', 'sortMode'].forEach(id => {{
      document.getElementById(id).addEventListener('input', () => {{ curPage = 0; render(); }});
    }});

    document.getElementById('btnExport').onclick = () => {{
      const favLoops = catalog.loops.filter(l => marks[l.id] === 'fav');
      const payload = {{ exportedAt: new Date().toISOString(), count: favLoops.length, favorites: favLoops }};
      const blob = new Blob([JSON.stringify(payload, null, 2)], {{ type: 'application/json' }});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'favoritos.json';
      a.click();
    }};

    document.getElementById('btnCopyPrompt').onclick = async () => {{
      const favLoops = catalog.loops.filter(l => marks[l.id] === 'fav');
      const sample = favLoops.slice(0, 80).map(l => `- #${{l.id}} (${{l.sheetPath}}): ${{l.name}} [folder: ${{l.folder || 'root'}}]`).join('\\n');
      const text = `Analiza mis ${{favLoops.length}} loops favoritos de VJ siguiendo scripts/GUIA_ANALIZAR_LOOPS.md.\\nFavoritos:\\n${{sample}}`;
      await navigator.clipboard.writeText(text);
      alert('Resumen copiado al portapapeles.');
    }};

    render();
  </script>
</body>
</html>
"""
    out_path.write_text(html, encoding="utf-8")


def process_one_video(
    idx: int,
    rel_path: Path,
    video_path: Path,
    out_dir: Path,
    ffmpeg: str | None,
    ffprobe: str | None,
    force: bool,
) -> dict[str, Any]:
    """Process one video file into a 6-frame sheet + metadata."""
    loop_id = f"{idx:04d}"
    slug = slugify(rel_path.stem)
    sheet_rel = f"sheets/{loop_id}_{slug}.jpg"
    sheet_abs = out_dir / sheet_rel
    folder_name = "" if str(rel_path.parent) == "." else str(rel_path.parent).replace("\\", "/")

    info = probe_video_ffprobe(ffprobe, video_path)
    metrics: dict[str, Any] = {
        "meanLuma": 0.0,
        "blackRatio": 0.0,
        "meanSat": 0.0,
        "motionScore": 0.0,
        "dominantHex": ["#00f0ff"],
    }

    if sheet_abs.exists() and not force and HAS_PIL:
        # Compute lightweight metrics from existing sheet without re-decoding video
        with Image.open(sheet_abs) as sh:
            tiles = [
                sh.crop((c * FRAME_W, r * FRAME_H, (c + 1) * FRAME_W, (r + 1) * FRAME_H))
                for r in range(2)
                for c in range(3)
                if sh.width >= FRAME_W * 3 and sh.height >= FRAME_H * 2
            ]
            if tiles:
                metrics = compute_visual_metrics(tiles)
    else:
        if ffmpeg and HAS_PIL:
            frames = extract_6_frames_ffmpeg(ffmpeg, video_path, info["duration"])
            metrics = compute_visual_metrics(frames)
            build_contact_sheet(frames, sheet_abs, f"#{loop_id} | {rel_path.name} ({info['duration']:.1f}s)")
        elif HAS_CV2 and HAS_PIL:
            frames, cv_info = extract_6_frames_cv2(video_path)
            if cv_info.get("probed"):
                info = cv_info
            metrics = compute_visual_metrics(frames)
            build_contact_sheet(frames, sheet_abs, f"#{loop_id} | {rel_path.name} ({info['duration']:.1f}s)")
        elif ffmpeg:
            extract_sheet_ffmpeg_only(ffmpeg, video_path, info["duration"], sheet_abs)
        else:
            raise RuntimeError("Missing backend: install ffmpeg (or imageio-ffmpeg / opencv-python) and pillow.")

    return {
        "id": loop_id,
        "name": rel_path.stem,
        "relPath": str(rel_path).replace("\\", "/"),
        "folder": folder_name,
        "duration": round(float(info["duration"]), 2),
        "width": info["width"],
        "height": info["height"],
        "sheetPath": sheet_rel,
        **metrics,
    }


def scan_videos(input_dir: Path) -> list[tuple[Path, Path]]:
    found: list[tuple[Path, Path]] = []
    for root, _, files in os.walk(input_dir):
        root_p = Path(root)
        for fn in files:
            p = root_p / fn
            if p.suffix.lower() in VIDEO_EXTS:
                found.append((p.relative_to(input_dir), p))
    found.sort(key=lambda item: str(item[0]).lower())
    return found


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract 6-frame contact sheets, 5x5 mosaics & HTML gallery from VJ video loops.")
    parser.add_argument("input_dir", help="Root folder containing VJ video loops (scanned recursively)")
    parser.add_argument("--out", default="./loop_sheets_out", help="Output folder (default: ./loop_sheets_out)")
    parser.add_argument("--workers", type=int, default=min(6, os.cpu_count() or 4), help="Parallel worker count")
    parser.add_argument("--mosaic-grid", type=int, default=5, help="Mosaic NxN grid size (default: 5 = 25 loops/image)")
    parser.add_argument("--limit", type=int, default=0, help="Optional max number of videos to process (0 = all)")
    parser.add_argument("--force", action="store_true", help="Re-generate sheets even if they already exist")
    args = parser.parse_args()

    input_dir = Path(args.input_dir).expanduser().resolve()
    out_dir = Path(args.out).expanduser().resolve()
    if not input_dir.is_dir():
        print(f"ERROR: Input folder not found: {input_dir}", file=sys.stderr)
        return 2

    ffmpeg, ffprobe = find_ffmpeg_bins()
    if not ffmpeg and not HAS_CV2:
        print(
            "ERROR: No video decoder found (ffmpeg or opencv-python).\n"
            "Install one quickly with:\n"
            "  pip install pillow imageio-ffmpeg\n"
            "or install system ffmpeg and add it to PATH.",
            file=sys.stderr,
        )
        return 3

    if not HAS_PIL:
        print("WARN: Pillow not installed; mosaics and color/motion metrics will be skipped (run: pip install pillow).")

    videos = scan_videos(input_dir)
    if args.limit > 0:
        videos = videos[: args.limit]
    if not videos:
        print(f"No video files found in {input_dir}")
        return 0

    out_dir.mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    print(f"[AETHER Loop Extractor] Found {len(videos)} videos in {input_dir}")
    print(f"  Decoder: {'ffmpeg (' + ffmpeg + ')' if ffmpeg else 'OpenCV'} | Workers: {args.workers} | Pillow: {HAS_PIL}")

    entries: list[dict[str, Any]] = []
    failed: list[dict[str, str]] = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        future_map = {
            pool.submit(process_one_video, i + 1, rel_p, abs_p, out_dir, ffmpeg, ffprobe, args.force): rel_p
            for i, (rel_p, abs_p) in enumerate(videos)
        }
        done_count = 0
        for fut in concurrent.futures.as_completed(future_map):
            rel_p = future_map[fut]
            done_count += 1
            try:
                entries.append(fut.result())
            except Exception as exc:
                failed.append({"relPath": str(rel_p).replace("\\", "/"), "error": str(exc)})
            if done_count % 25 == 0 or done_count == len(videos):
                elapsed = time.time() - t0
                print(f"  Progress: {done_count}/{len(videos)} ({elapsed:.1f}s)")

    entries.sort(key=lambda e: e["id"])
    mosaics = build_mosaics(entries, out_dir, max(2, args.mosaic_grid))

    catalog = {
        "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "rootName": input_dir.name,
        "totalLoops": len(entries),
        "failedCount": len(failed),
        "mosaics": mosaics,
        "loops": entries,
        "failed": failed,
    }
    (out_dir / "catalog.json").write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")
    build_gallery_html(catalog, out_dir / "galeria.html")

    print(f"\nDONE in {time.time() - t0:.1f}s!")
    print(f"  Sheets:   {out_dir / 'sheets'} ({len(entries)} files)")
    print(f"  Mosaics:  {out_dir / 'mosaics'} ({len(mosaics)} files)")
    print(f"  Catalog:  {out_dir / 'catalog.json'}")
    print(f"  Gallery:  {out_dir / 'galeria.html'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
