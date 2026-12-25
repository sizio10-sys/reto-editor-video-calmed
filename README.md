# Video de expectativa · Seminarios Calmed (sombras, color y bioseguridad)

Reel vertical de 30 s para anunciar los seminarios de Calmed.co, hecho con **Claude Code** como editor y **[Video Editor Architect](https://github.com/soyenriquerocha/video-editor-architect)** (Remotion) como motor de render. Lo hice siendo principiante: Claude hizo la parte técnica y me explicó cada decisión.

**La edición la hizo Claude**: sin Higgsfield ni generadores de video. Cada cuadro sale de código (ffmpeg, Python y Remotion) que está en este repo.

| Entrega del reto | Dónde |
|---|---|
| 1. Video de ejemplo (el que repliqué) | Anuncio de Facebook de un estudio de tatuajes: [referencia/](referencia/README.md) |
| 2. Mi video, hecho con Claude | ▶️ [`video/seminarios-calmed-expectativa-v3.mp4`](video/seminarios-calmed-expectativa-v3.mp4) · 1080×1920 · 30 fps · 30 s |
| 3. Todo lo que usé | Prompts en [prompts/](prompts/README.md), código del editor y skills en [editor/](editor/), scripts del video en [proceso/](proceso/) |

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

## ¿Es una automatización?

**Sí, la edición es automática por código, con Claude como director.** No hay línea de tiempo ni clics: Claude escribe la edición como archivos (scripts y un JSON) y las herramientas generan el video solas. Con los mismos archivos sale el mismo video cada vez, y cada cambio es una versión nueva.

```
Clips propios ──► montaje.py (ffmpeg: cortes, zoom, B/N y color) ──► base.mp4
                  musica.py (música original por código)
                  transiciones.py (4 rasgados + 4 destellos) ──► base-v3.mp4
Claude escribe ──► edicion-v3.json (rótulos, zooms, cierre)
                         │
                         ▼
     render.ts (Remotion) ──► volumen a -14 LUFS ──► control de calidad ──► final-v3.mp4
```

Evidencia medida en este video (de [`evidencia/reporte-calidad.md`](evidencia/reporte-calidad.md)):

| Qué | Dato |
|---|---|
| Render final v3 | 7 min 14 s, 900 cuadros (30 s a 30 fps), sin intervención manual |
| Volumen | −13.9 LUFS y pico −3.2 dBTP: pasa 2 de 2 checks automáticos |
| Versiones | v1 borrador → v2 → v3, cada una un archivo nuevo |

**Qué está automatizado y qué no, para ser claros:**

- **Videos donde hablo a cámara:** el editor trae el flujo `/editar <video>`: transcribe, quita silencios y muletillas, pone subtítulos, títulos, tarjetas y zooms, renderiza y revisa, con 3 puntos de control para que yo apruebe el texto, la dirección y el borrador. En mi equipo solo lo probé con un video de prueba de 6 s con voz sintética; todavía no con un video mío hablando a cámara.
- **Videos sin voz, como este:** Claude escribió el montaje a la medida (qué clip, qué segundo, qué texto). El proceso es repetible, pero para otro video Claude tiene que escribir su propio montaje: no es "subir cualquier video y listo".
- **Lo que siempre pongo yo:** los clips, la idea del video y el visto bueno final.

## Qué hay en este repo

- `video/`: el MP4 final.
- `referencia/`: qué video repliqué y su análisis cuadro por cuadro.
- `prompts/`: el prompt de operación del editor y mis pedidos.
- `editor/`: mi copia de Video Editor Architect con lo que construimos encima: rótulos con ✅/❌ y cierre (`src/estilo/rotulos.ts`, `src/reel/Rotulo.tsx`), la herramienta ver-fino (`herramientas/estilo/ver-fino.ts`), las transiciones (`herramientas/py/transiciones.py`), los parches para Windows (anotados en `editor/ESTADO.md`) y las skills y agentes en `editor/.claude/`.
- `proceso/`: los scripts y archivos de edición de este video. Los clips originales no se incluyen.
- `evidencia/`: la hoja de cuadros, la ráfaga y el reporte de calidad.

### Para reproducirlo

1. Pega [`prompts/01-prompt-editor.md`](prompts/01-prompt-editor.md) en Claude Code y sigue la Fase 0 (instala todo).
2. Usa la carpeta `editor/` en lugar de clonar el repo original para tener las capas nuevas.
3. Pásale a Claude tus propios clips junto con los archivos de `proceso/` (montaje, música, transiciones y la edición v3) y pídele un video así.

## Créditos y licencias

- Motor: [Video Editor Architect](https://github.com/soyenriquerocha/video-editor-architect) de Enrique Rocha (MIT), sobre [Remotion](https://www.remotion.dev) (gratis para personas y empresas de hasta 3 personas: [remotion.dev/license](https://www.remotion.dev/license)).
- Tipografías OFL de Google Fonts (Anton, Inter).
- Clips, marca y música: Calmed.co.
