# ESTADO

Estado: Rótulos con ✅/❌ y cierre de Instagram construidos y probados; falta la ficha del estilo mezcla cuando terminen las mediciones de las refs 3, 5 y 6.

## Qué se hizo
- 2026-12-15 · Fase 0: whisper.cpp b5907 instalado (EDITOR_WHISPER_CLI y EDITOR_VAD_CLI con setx) y fuentes OFL preparadas.

- 2026-12-15 · Fase 1: creador.json creado (nombre Calmed, @calmed.co, instagram, es, base-neutra).
- 2026-12-15 · marca.md creado desde calmed_brand_kit.md (colores, tipografías, voz) y la estrategia de marketing (estructura de reel).

- 2026-12-18 · Revisión tras el reinicio: las 14 fuentes OFL están y traen acentos, ñ, ¿ y ¡. Faltaba el Chromium de Playwright y se volvió a bajar; doctor 13 de 13.
- 2026-12-18 · Prueba de instalación con un video sintético (`proyectos/2026-12-18-prueba-instalacion`, sin persona): ingesta, transcripción, cortes, base, subtítulos y render. La detección de cara corre, pero falta probarla con una persona real.

- 2026-12-20 · Nueva herramienta herramientas/estilo/ver-fino.ts (ráfagas de 1 s a 30 cps por cada cambio de imagen). Analizadas 2 referencias: el anuncio de Facebook 1552399523044375 y una grabación de una historia de Instagram que llegó por WhatsApp.

- 2026-12-22 · Llegaron 4 referencias más (ref3 a ref6 en referencias/estilos/calmed-ref/): las 4 son educativas, 3 con persona y producto, y 3 con el mismo cierre de Instagram. Se miden sus subtítulos con medir.ts.

- 2026-12-23 · Video de expectativa de los seminarios en proyectos/2026-12-23-seminarios-sombras-color (sin tocar el código del editor): montaje con 6 clips (montaje.py), música original sintetizada (musica.py) y textos (armar.mjs). Entregado: salida/final-v2.mp4.

- 2026-12-25 · Video de los seminarios, v3: el título de Jonathan Velandia pasa de "profesional APH" a "Magíster en Seguridad y Salud" y hay 4 transiciones de papel rasgado y 4 destellos. Herramienta nueva: herramientas/py/transiciones.py (plan en transiciones.json del proyecto; escribe una base nueva, base-v3.mp4). El tramo 18.0–20.45 s de final-v3.mp4 se volvió a renderizar aparte y se unió. Para publicar: salida/seminarios-calmed-expectativa-v3.mp4.

## Qué sigue
- Agregar Montserrat (tarjetas) a biblioteca/fuentes si el creador lo pide (OFL).
- Pedido A en curso: referencias en referencias/estilos/calmed-ref/ (análisis en analisis.md). Falta que el creador elija la referencia, qué construir primero (música o transición rasgada) y si usa Gemini.

## Decisiones
- 2026-12-15 · MODO CLASE de Whisper: se usa ggml-large-v3-turbo-q5_0.bin (~574 MB) en C:/Users/Asus/.cache/video-editor/modelos, fijado en .claude/settings.json > env.EDITOR_WHISPER_MODELO. Los tiempos por palabra pueden correrse un poco porque la herramienta se calibró con large-v3.
- 2026-12-15 · Parche 1 (herramientas/transcribir.ts): '--dtw' usa 'large.v3.turbo' si EDITOR_WHISPER_MODELO contiene "turbo"; si no, 'large.v3'.
- 2026-12-15 · Parche 2 (herramientas/doctor.ts, chequeo 'Modelo large-v3'): mínimo 500_000_000 bytes si el modelo es turbo; si no, 2_900_000_000.
- Para volver a la calidad máxima: borrar el "env" de .claude/settings.json y correr el instalador (baja large-v3).
- 2026-12-15 · El Python 3.12 de uv quedó en C:/Users/Asus/.cache/video-editor/python (UV_PYTHON_INSTALL_DIR), porque la copia en AppData/Roaming/uv quedó rota por un corte de red. El .venv apunta ahí: no borrar esa carpeta.
- 2026-12-15 · Parche 3 (herramientas/lib/fuentes-ofl.ts): si una instancia sale con otro sha256 se avisa (⚠) en vez de fallar. Motivo: en Windows --remove-overlaps de skia-pathops da otro binario que en macOS (Inter-SemiBold/Bold/ExtraBold); la fuente variable de origen sí se verifica con sha256 y las versiones (fonttools 4.63.0, skia-pathops 0.9.2) son las fijadas. Aceptado por el creador.
- 2026-12-15 · whisper.cpp se instala desde PowerShell: en Git Bash el tar de /usr/bin no entiende rutas C:\.
- 2026-12-18 · Parche 4 (herramientas/render.ts): en Windows el render fallaba con EPERM porque Remotion recrea los accesos de public/ con symlinks, que piden administrador. Ahora el bundle los enlaza con junctions y, al limpiar, quita primero esos enlaces para no tocar proyectos/ ni biblioteca/. Prueba: pruebas/unit/render-junctions.test.ts.
- 2026-12-18 · En Windows la suite completa da fallos (33 de 1610 antes del parche 4): la mayoría por rutas con \, `npx` sin shell, permisos tipo Unix, fixtures que el repo no trae o la huella de Inter. No se corrigieron.
- 2026-12-22 · Pedido F (construido): capas `rotulos` (palabra GRANDE en Anton inclinada + línea chica, con marca ✅ / ❌ / flecha / círculo, entrada pop o golpe) y `cierre` (fondo oscurecido + ícono de la red + @ + frase opcional). Archivos: src/esquema/edicion.ts (campos opcionales: las EDL viejas siguen válidas), src/estilo/rotulos.ts, src/reel/Rotulo.tsx, Reel.tsx (sin subtítulos que empiecen dentro del cierre), validar.ts (R2 y R12 revisan los rótulos), prueba pruebas/unit/rotulos.test.ts. Probado en proyectos/2026-12-18-prueba-instalacion/salida/final-v3.mp4. El ícono es un dibujo genérico de cámara, no el logo oficial.
- 2026-12-22 · Estilo: el creador quiere elegirlo "según la necesidad" de cada video. Base: la mezcla (persona con producto + ranking + karaoke), con los modos tienda y experta como variantes.
