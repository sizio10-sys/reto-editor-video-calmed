# Video de expectativa · Seminarios Calmed (sombras, color y bioseguridad)

Reel vertical de 30 s para anunciar los seminarios de Calmed.co, hecho con **Claude Code** como editor y **[Video Editor Architect](https://github.com/soyenriquerocha/video-editor-architect)** (Remotion) como motor de render. Lo hice siendo principiante: Claude hizo la parte técnica y me explicó cada decisión.

▶️ **Video final:** [`video/seminarios-calmed-expectativa-v3.mp4`](video/seminarios-calmed-expectativa-v3.mp4) · 1080×1920 · 30 fps · 30 s

![Hoja de cuadros: un cuadro cada 2 segundos](evidencia/hoja-de-cuadros.jpg)

## Cómo se hizo

| Paso | Qué se hizo | Archivo |
|---|---|---|
| 1. Taller | Instalé la herramienta en Windows: Node, ffmpeg, whisper.cpp (modelo turbo), Python con OCR y Remotion. El doctor quedó en 13 de 13. | — |
| 2. Referencias | Analicé 6 reels de referencia cuadro por cuadro (ráfagas de 1 s a 30 cuadros por segundo) para copiar el **lenguaje** (ritmo, rótulos, cierre), nunca su contenido. | — |
| 3. Herramientas nuevas | Construimos lo que faltaba: rótulos grandes con ✅, cierre con la red social y transiciones de **papel rasgado** y **destellos**. | [`proceso/transiciones.py`](proceso/transiciones.py) |
| 4. Montaje | 19 tomas de clips propios con zoom, blanco y negro para el gancho y color para los seminarios. | [`proceso/montaje.py`](proceso/montaje.py) |
| 5. Música | Música **original sintetizada** con código (120 bpm), sin muestras de terceros. | [`proceso/musica.py`](proceso/musica.py) |
| 6. Edición | Rótulos, zooms y cierre en un archivo de edición que Remotion renderiza. | [`proceso/edicion-v3.json`](proceso/edicion-v3.json), [`proceso/transiciones.json`](proceso/transiciones.json) |
| 7. Control de calidad | Volumen medido con ffmpeg: −13.9 LUFS (meta −14 ±1) y pico −3.2 dBTP (meta ≤ −1). Pasa 2 de 2. | [`evidencia/reporte-calidad.md`](evidencia/reporte-calidad.md) |
| 8. Ajuste | v3: corregí el título del certificador y agregué 4 rasgados y 4 destellos. Cada versión es nueva; nada se sobrescribe. | — |

### Una transición vista de cerca

Ráfaga de 1 segundo (de 4.5 s a 5.5 s) a 30 cuadros por segundo; se lee de izquierda a derecha y de arriba abajo. Aquí se ve el **papel rasgado** que entra en unos 10 cuadros, algo que una hoja de 1 cuadro por segundo no muestra:

![Ráfaga de la transición de papel rasgado](evidencia/rafaga-transicion-5s.jpg)

## Qué hay en este repo

- `video/`: el MP4 final.
- `proceso/`: los scripts y archivos de edición del video. Los clips originales no se incluyen.
- `evidencia/`: la hoja de cuadros, la ráfaga y el reporte de calidad.

## Créditos y licencias

- Motor: [Video Editor Architect](https://github.com/soyenriquerocha/video-editor-architect) de Enrique Rocha (MIT), sobre [Remotion](https://www.remotion.dev) (gratis para personas y empresas de hasta 3 personas: [remotion.dev/license](https://www.remotion.dev/license)).
- Tipografías OFL de Google Fonts (Anton, Inter).
- Clips, marca y música: Calmed.co.
