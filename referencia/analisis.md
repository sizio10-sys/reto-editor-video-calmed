# Análisis de referencias · estilo "calmed-ref" (en estudio)

Fecha: 2026-12-20. Etiquetas: **VI** (lo vi en cuadros), **MEDÍ** (salió de una herramienta, con su n), **N/A** (no se pudo saber).
Se copia el LENGUAJE de edición, nunca el contenido (caras, logos, música, clips).

## Referencia 1 · Anuncio de Facebook (Ads Library id 1552399523044375)

Estudio de tatuajes. 22.4 s, 720×1280, 30 fps (MEDÍ, ffprobe). Voz en off sobre tomas del estudio y de tatuajes; nadie habla a cámara después del segundo 2.

| Capa | Qué hace | Etiqueta |
|---|---|---|
| Ritmo | 5 cortes secos con umbral 0.3 (13.4 por minuto, toma mediana 3.3 s); pero hay ~12 tomas distintas, porque varias se unen con transiciones que el detector no cuenta | MEDÍ (n=1 video) + VI |
| Cambios de imagen | 28 eventos con umbral 0.04 en 22 s (cortes, transiciones, movimientos) | MEDÍ (ver-fino) |
| Subtítulos | Frase completa, no palabra por palabra. Blanco #FDFCFD con borde oscuro #110B09 de 5.25 px, 92 % en MAYÚSCULAS, 3 palabras por evento (p50; p90 4), 2 a 4 renglones, 1.97 s cada uno (p50), centro en Y 1496 de 1920 (un poco abajo del centro) | MEDÍ (n=13) |
| Fuente | Sans muy gruesa y redondeada; el nombre exacto no se puede saber | VI / N/A |
| Gancho (0–3 s) | Persona a cámara, guiño y saludo con la mano, texto con la oferta y el precio desde el cuadro 1 | VI |
| Transición rasgada | Papel rasgado con borde blanco que descubre la siguiente toma, de 1.7 a 2.3 s (~18 cuadros) | VI |
| Logo | Logo circular que entra con giro y escala (~8 cuadros, 2.4 a 2.7 s) y se queda arriba hasta ~6.5 s | VI |
| Collage | 3 tatuajes apilados en franjas, de 6.5 a 8 s | VI |
| Barrido con desenfoque | Desenfoque de movimiento entre tomas (8.0, 12.9 y 17.5 s, unos 3 a 4 cuadros) | VI |
| Destello de luz | Fogonazo naranja y blanco de unos 6 cuadros (~14.3 s) | VI |
| Tarjetas y titular | Sin titular fijo; 1 tarjeta detectada, probablemente un falso positivo | MEDÍ (n=1) |
| Stickers y SFX | 0 stickers; 0 % con SFX detectados | MEDÍ (overlays) |
| Voz | 70 palabras en 22.4 s (~188 por minuto) | MEDÍ (whisper) |
| Música | Hay música de fondo; no medí ni el género ni el tempo | N/A (Gemini podría decirlo) |
| Cierre / CTA | "AGENDA TU CITA!" como subtítulo en los últimos ~1.5 s, sobre la foto del mejor resultado | VI |

## Referencia 2 · Video que llegó por WhatsApp (es otro anuncio)

No es el mismo anuncio del enlace: es una grabación de pantalla de una historia de Instagram de una marca de crema anestésica para tatuajes. Dura 59.7 s y mide 480×854 con el marco y la interfaz de Instagram, así que los medidores automáticos no sirven aquí. Solo miré cuadros.

| Capa | Qué hace | Etiqueta |
|---|---|---|
| Gancho | El producto en la mano, en primer plano, desde el cuadro 1, con texto "para este tatuaje utilizamos…" | VI |
| Subtítulos | Pequeños, en minúsculas, rosa con brillo, arriba (no abajo) | VI |
| Tarjeta de producto | Imagen "Verifica tu producto original" encima de la toma, de ~5 a ~14 s | VI |
| Tomas | Primeros planos del proceso de tatuaje; 64 cambios de imagen en 60 s | MEDÍ (ver-fino, umbral 0.04) |
| Cierre | El tatuaje terminado y a color | VI |
| Música y voz | Testimonio del tatuador en voz en off | VI; la música, N/A |

## Cómo se aplica en el editor

| Lo que hace la referencia | ¿Lo hace la herramienta? |
|---|---|
| Subtítulos en frase, blancos con borde, mayúsculas, abajo del centro | **Sí** (máx. 3 palabras por subtítulo; la ref. usa 3 a 4) |
| Logo que entra con pop | **Sí**, como sticker con entrada pop (con el logo de Calmed) |
| Tomas del producto, estudio y tatuajes a pantalla completa | **Sí**, como inserts de video, con material propio |
| Tarjeta de producto encima de la toma | **Sí**, como insert de imagen en tarjeta |
| Barrido con desenfoque | **Parcial**: hay desenfoque y zoom; falta el barrido de lado |
| Transición de papel rasgado | **Falta herramienta** (pedido F) |
| Destello de luz | **Falta herramienta** (pedido F) |
| Collage de 3 fotos | **Falta herramienta** (pedido F) |
| Música de fondo con ducking | **Falta herramienta** (pedido F) |

## Referencias 3 a 6 (WhatsApp, 2026-12-22)

Las cuatro son grabaciones de 478×850 a 30 fps. Los cortes salen de referencia.ts (MEDÍ, n=1 por video); lo demás lo vi en la hoja de 1 cuadro por segundo (VI).

| # | Cuenta y tema | Duración · cortes | Lo que define su edición (VI) |
|---|---|---|---|
| 3 | Micropigmentadora sentada a cámara: ranking de insumos | 26.1 s · 3 cortes (6.9/min) | Un rótulo arriba por tema ("Agujas:", "Pigmentos:", "Anestésicos:"). Las fotos de los productos entran en una escala "Muy bueno / Bueno / Malo". Subtítulos finos y pequeños. Un destello blanco. Cierre de ~4 s con el logo de Instagram y el @ |
| 4 | Explicación animada de micropigmentación de cejas (Bacán Beauty) | 54.5 s · 5 cortes (5.5/min) | Todo es animación (piel, folículo, aguja), sin persona. Subtítulo karaoke arriba con la palabra clave resaltada en un recuadro. Etiquetas como "3 meses después" o "raíz viva". Cierre con la marca y el mismo cierre de Instagram |
| 5 | Vendedora en una bodega de insumos: comprar con poco presupuesto | 48.0 s · 13 cortes (16.3/min) | Tipografía cinética: palabra GRANDE en itálica condensada más palabra chica, flechas, círculos, ✅ y ❌, números enormes ("NO COMPRES 1000"). Una palabra a la vez a la altura del pecho. Sostiene cada producto que nombra. Mismo cierre de Instagram |
| 6 | Vendedor con productos sobre la mesa (tienda de insumos) | 36.1 s · 7 cortes (11.6/min) | Subtítulo karaoke con la palabra dicha en verde. Meme de película en tarjeta. Logo grande que entra arriba. Tarjeta amarilla con horario. B-roll de tatuadores. Efecto de fuego al final |

**Lo que se repite (VI):**
- 3 de 4 (y la referencia 1) son una persona a cámara que sostiene o señala el producto del que habla.
- Las referencias 3, 4 y 5 cierran igual: fondo oscurecido, logo de Instagram que cambia de color y el @ (~4 s).
- Los textos de apoyo cambian con cada idea: categoría, ranking, número o ✅/❌. No son solo subtítulos.
- Las 4 son educativas (cómo elegir, qué comprar, cómo funciona). Encajan con la voz de Calmed: "cada reel deja un tip".

**Qué agrega esto a la propuesta (herramienta):**

| Capa | ¿La hace? |
|---|---|
| Subtítulo karaoke con palabra resaltada (6, 4) | **Sí**: resaltado de color en subtítulos |
| Rótulo de tema fijo arriba (3) | **Sí**: titular que cambia por tramo (se prueba) |
| Fotos de producto que entran con pop (3, 5) | **Sí**: stickers PNG con entrada pop |
| Tarjeta de dato (horario, "3 meses después") | **Sí**: tarjetas |
| Meme o clip en tarjeta (6) | **Sí**: insert de video en tarjeta (con licencia) |
| Escala Muy bueno / Bueno / Malo (3) | **Parcial**: con tarjetas en grupo; falta el diseño exacto |
| Tipografía cinética grande + chica, flechas, ✅/❌ (5) | **Falta herramienta** (pedido F) |
| Cierre de Instagram con @ animado (3, 4, 5) | **Falta herramienta** (pedido F, chico) |
| Animación explicativa sin persona (4) | **Falta herramienta**: es otro tipo de video |
