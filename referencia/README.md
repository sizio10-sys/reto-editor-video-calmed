# Video de ejemplo (la referencia)

El video que repliqué es un **anuncio de Facebook de un estudio de tatuajes** (22.4 s, 720×1280, 30 fps), de la Biblioteca de anuncios de Meta:
https://www.facebook.com/ads/library/?id=1552399523044375

No lo subo a este repo porque no es mío: lo entrego aparte en la plataforma del reto. De él copié el **lenguaje** de edición, nunca su contenido (ni caras, ni logos, ni música, ni clips).

## Qué tomé de la referencia

| Capa de la referencia | En mi video |
|---|---|
| Transición de papel rasgado con borde blanco (~18 cuadros) | 4 rasgados, construidos como herramienta nueva (`proceso/transiciones.py`) |
| Destello de luz naranja y blanco (~6 cuadros) | 4 destellos |
| Textos grandes en mayúsculas, sans muy gruesa | Rótulos en Anton con frase chica de apoyo (capa nueva `rotulos` del editor) |
| Gancho fuerte en los primeros 3 s | "NO DESLICES · si vives de trabajar la piel" + a quién va dirigido |
| Tomas del estudio y tatuajes a pantalla completa, con cortes rápidos | 19 tomas de mis propios clips, de 0.5 a 2.5 s |
| Cierre con llamado a la acción | WhatsApp + @calmed.co y cierre con ícono de Instagram (capa nueva `cierre`) |
| Música de fondo | Música original sintetizada con código (`proceso/musica.py`) |

El análisis completo, cuadro por cuadro y con etiquetas VI / MEDÍ / N/A, está en [analisis.md](analisis.md).
