# Carpeta de Materiales Reales — JuliFor3D Studio (`.agents/materiales/`)

Guarda aquí tus videos grabados en el taller (`.mp4`, `.mov`, `.mkv`, `.webm`):
- Tu **Creality SparkX i7** imprimiendo en vivo o en timelapse.
- Tomas mostrando o moviendo figuras, llaveros, cuadros o piezas terminadas en la mano.

### Cómo los usa el agente automáticamente (`Modo D — raw_materials`)
Cuando escribes **`sube un video`** (o eliges **Modo D** en el Dashboard):
1. El agente revisa esta carpeta y elige un video sin repetir el último usado (registro automático en SQLite).
2. Le aplica **cortes dinámicos cada 2–3 segundos**, zoom/ritmo ágil, corrección de color, **música de fondo**, **efectos de sonido (`whoosh`/`pop`/`ding`)** y **subtítulos sincronizados** de 3–4 palabras con voz **Gemini TTS**.
3. Rota automáticamente entre tus videos de `.agents/materiales/`, tus fotos de **Instagram (`@julifor3d`)**, contenido **100 % con IA (Wan 2.2 / GSAP / Lobo JF)** y **remakes virales** de TikTok Creative Center y Google Trends Bogotá.

> Nota: Los archivos de video dentro de esta carpeta están ignorados en `.gitignore` y `firebase.json` para no subir peso al repositorio ni al sitio web.
