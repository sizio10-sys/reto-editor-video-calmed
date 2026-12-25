# Reporte — 2026-12-23-seminarios-sombras-color

Actualizado: 2026-12-25T16:56:39.949Z. Lo genera `herramientas/lib/reporte.ts` desde `reporte.json`: no lo edites a mano.

Cada número lleva su N y su fuente; lo que no se midió queda N/A con su nota. "Cumple X de Y" cuenta solo los checks medidos.

## v3 (la más reciente) · cumple 2 de 2 checks (0 N/A)

**Lo que impide subir** (cumple 2 de 2 checks (0 N/A))

| Check | Estado | Valor | Criterio | N | Fuente | Nota |
|---|---|---|---|---|---|---|
| Loudness integrada del MP4 final | **PASA** | -13.9 LUFS | -14 ±1 LUFS | — | ffmpeg ebur128=peak=true sobre salida/final-v3.mp4 |  |
| Pico real (true peak) del MP4 final | **PASA** | -3.2 dBTP | ≤ -1 dBTP | — | ffmpeg ebur128=peak=true sobre salida/final-v3.mp4 |  |

### Render final

Generado: 2026-12-25T16:56:39.949Z. cumple 2 de 2 checks (0 N/A).

| Etapa | Tiempo |
|---|---|
| validacion | 0.1 s |
| preparacion | 0.1 s |
| bundle | 21.7 s |
| navegador | 1.1 s |
| composicion | 1.1 s |
| video | 4 min 59 s |
| audio | 1 min 42 s |
| loudnorm | 1.4 s |
| mux | 0.6 s |
| medicion | 0.2 s |
| verificacion | 0.1 s |
| **total** | **7 min 08 s** |

- Salida: salida/final-v3.mp4 (55.7 MB, 900 cuadros, 30 s).
- Loudness: 1ª pasada midió I -10.19 LUFS, pico 0.63 dBTP, LRA 2.1 LU; loudnorm aplicó en modo linear (objetivo I -14, TP -1.5, LRA 11). MP4 final: I -13.9 LUFS, LRA 2 LU, pico real -3.2 dBTP.

## v2 · cumple 2 de 2 checks (0 N/A)

**Lo que impide subir** (cumple 2 de 2 checks (0 N/A))

| Check | Estado | Valor | Criterio | N | Fuente | Nota |
|---|---|---|---|---|---|---|
| Loudness integrada del MP4 final | **PASA** | -13.9 LUFS | -14 ±1 LUFS | — | ffmpeg ebur128=peak=true sobre salida/final-v2.mp4 |  |
| Pico real (true peak) del MP4 final | **PASA** | -3.2 dBTP | ≤ -1 dBTP | — | ffmpeg ebur128=peak=true sobre salida/final-v2.mp4 |  |

### Render final

Generado: 2026-12-23T14:00:16.992Z. cumple 2 de 2 checks (0 N/A).

| Etapa | Tiempo |
|---|---|
| validacion | 0.0 s |
| preparacion | 0.1 s |
| bundle | 3.1 s |
| navegador | 0.6 s |
| composicion | 1.1 s |
| video | 3 min 20 s |
| audio | 1 min 36 s |
| loudnorm | 1.6 s |
| mux | 0.8 s |
| medicion | 0.3 s |
| verificacion | 0.1 s |
| **total** | **5 min 03 s** |

- Salida: salida/final-v2.mp4 (54.6 MB, 900 cuadros, 30 s).
- Loudness: 1ª pasada midió I -10.19 LUFS, pico 0.63 dBTP, LRA 2.1 LU; loudnorm aplicó en modo linear (objetivo I -14, TP -1.5, LRA 11). MP4 final: I -13.9 LUFS, LRA 2 LU, pico real -3.2 dBTP.

## v1 · cumple 0 de 0 checks (0 N/A)

### Borrador 720×1280

Generado: 2026-12-23T13:51:33.082Z. cumple 0 de 0 checks (0 N/A).

| Etapa | Tiempo |
|---|---|
| validacion | 0.1 s |
| preparacion | 0.3 s |
| bundle | 9.4 s |
| navegador | 1.4 s |
| composicion | 2.3 s |
| video | 3 min 49 s |
| verificacion | 0.2 s |
| **total** | **4 min 03 s** |

- Salida: salida/borrador-v1.mp4 (9.8 MB, 900 cuadros, 30 s).

## Tiempos por etapa (manifest.json)

| Etapa | Tiempo | Detalle |
|---|---|---|
| ingesta | 1.4 s |  |
| borrador-v1 | 4 min 10 s | validacion 0.1 s · preparacion 0.3 s · bundle 9.4 s · navegador 1.4 s · composicion 2.3 s · video 3 min 49 s · verificacion 0.2 s |
| render-v2 | 5 min 06 s | validacion 0.0 s · preparacion 0.1 s · bundle 3.1 s · navegador 0.6 s · composicion 1.1 s · video 3 min 20 s · audio 1 min 36 s · loudnorm 1.6 s · mux 0.8 s · medicion 0.3 s · verificacion 0.1 s |
| render-v3 | 7 min 14 s | validacion 0.1 s · preparacion 0.1 s · bundle 21.7 s · navegador 1.1 s · composicion 1.1 s · video 4 min 59 s · audio 1 min 42 s · loudnorm 1.4 s · mux 0.6 s · medicion 0.2 s · verificacion 0.1 s |
