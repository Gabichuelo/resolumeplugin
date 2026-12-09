# Guía para Extraer y Analizar tus Loops VJ (100 a 1.000+ vídeos)

Esta guía sirve tanto para ti como para **Antigravity en el ordenador de casa**: convierte gigabytes de vídeos `.mp4 / .mov / .mkv / .webm` en un kit ligero de análisis (**~80–120 KB por loop**) sin mover vídeos pesados.

---

## 1. Preparación rápida (solo la primera vez en el PC de casa)

1. Abre este repositorio (`Gabichuelo/resolumeplugin`, rama `main`) en Antigravity o una terminal y asegúrate de tener `git pull`.
2. Instala las dependencias ligeras de Python (incluye decodificador `ffmpeg` portátil si no tienes `ffmpeg` en Windows):

```bash
pip install pillow imageio-ffmpeg
```

---

## 2. Extraer las hojas de contacto y mosaicos

Ejecuta el script apuntando a tu carpeta raíz de loops (escanea todas las subcarpetas automáticamente):

```bash
python scripts/extract_loop_sheets.py "D:\RUTA\DE\TUS\LOOPS" --out "./loop_sheets_out"
```

Qué genera en `./loop_sheets_out`:
- `sheets/0001_nombre.jpg` → **6 fotogramas (`3×2`)** por cada loop (ves geometría, colores, relieve 3D y movimiento).
- `mosaics/mosaic_001.jpg` → **Láminas de 25 loops por imagen (`5×5`)** con su `#ID` y nombre (1.000 loops caben en solo **40 imágenes**).
- `catalog.json` → Duración, resolución, porcentaje de negro (ideal para LED), saturación, nivel de movimiento y colores dominantes.
- `galeria.html` → **Galería visual offline** para marcar tus loops con **⭐ Favorito** o **❌ Descartar**, ordenar por movimiento/negro/color y descargar **`favoritos.json`** o copiar el resumen con 1 clic.

*(Si se corta a medias, vuelve a lanzarlo sin `--force`: reutiliza lo ya extraído.)*

---

## 3. Reglas para Antigravity (qué hacer con las hojas de contacto)

> **IMPORTANTE:** No se deben generar 1.000 shaders GLSL distintos (sobrecargaría la GPU del Mini-PC y el ~80% de packs VJ son variaciones de color/ángulo que AETHER-VJ ya hace con sus 30 paletas y 8 faders).

Cuando el usuario te pase `./loop_sheets_out` (y opcionalmente `favoritos.json` o una lista de `#IDs` favoritos + qué loops actuales de AETHER-VJ quiere quitar):

1. **Triaje rápido sin saturar contexto:**
   - Lee `catalog.json` (y `favoritos.json` si existe) para agrupar por carpeta, color y nivel de movimiento.
   - Inspecciona visualmente las láminas de `mosaics/mosaic_*.jpg` primero (25 loops de un vistazo) y abre `sheets/<id>_*.jpg` **solo** de los candidatos top o favoritos del usuario para estudiar su movimiento fotograma a fotograma.
2. **Destilar arquetipos únicos:**
   - Agrupa los favoritos en estilos distintos (por ejemplo: arcos 3D concéntricos, túneles octagonales de espejos, lluvia de chispas en espiral, facetas biseladas 3D, partículas disco, matrices geométricas, etc.).
   - Propón al usuario **reemplazar los huecos/loops actuales menos usados** (o cubrir exactamente los que el usuario indique) antes de añadir bancos extra por encima de 200 loops.
3. **Arquitectura exacta de shaders en AETHER-VJ:**
   - Librería compartida WebGL2: `js/shaders/common.glsl.js` (usa siempre `COMMON_GLSL_HEADER`, `transformOrthoCoords(vUv)`, `proPalette(...)`, `proGrade(...)`, `shadeBevelShape(...)`, `studioShade3D(...)`, `renderNeonTube(...)`, `applyGlobalSweep(...)`, `computeStrobeGain()`).
   - Generadores:
     - `0..119`: `js/shaders/generators.glsl.js`
     - `120..159`: `js/shaders/generators_extra_1.glsl.js`
     - `160..199`: `js/shaders/generators_extra_2.glsl.js`
   - Nombres, descripciones y presets del Asistente Fácil: `js/state.js`.
4. **Reglas estrictas GLSL ES 3.00 (evitar pantallas negras o errores de compilación):**
   - **Nunca** multipliques `uTime` por un `uniform` mutable (`uTime * uSpeed`) porque provoca saltos al mover faders; usa `uTime * constante`.
   - **Nunca** uses palabras reservadas en GLSL: `active`, `sample`, `filter`, `input`, `output`, `smooth`.
   - Protege siempre `pow(max(x, 0.0001), y)` y `sqrt(max(x, 0.0001))`.
   - Respeta `uScale`, `uComplexity`, `uThickness`, `uChaos`, `uStyleMode` y `uBeatPulse`.
   - Si haces sombras 3D o raymarching, aplica sombreado real (`studioShade3D` / `shadeBevelShape`) sin oscurecer el primer plano ni dejar costuras entre celdas de `fract()`.
5. **Compilar y verificar antes de subir:**
   - Ejecuta `node build-bundle.js` (regenera `js/aether-vj.bundle.js` y `js/aether-projector.bundle.js`).
   - Verifica sintaxis con `node --check` sobre los archivos modificados.
   - Haz `git add` **únicamente** de los archivos de código/bundles modificados (no subas `loop_sheets_out/` al repo; si quieres mantenerlo fuera de git, déjalo fuera del workspace o sin añadir).
   - Haz `git push origin main` para poder desplegarlo después en el Mini-PC (`192.168.1.151:8080`).
