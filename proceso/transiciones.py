"""Transiciones sobre una base ya montada (cortes secos): papel rasgado y destello de luz.

  .venv/Scripts/python.exe herramientas/py/transiciones.py <base.mp4> <plan.json> <salida.mp4> [--solo-cuadros carpeta]

plan.json: [{"en": 5.0, "tipo": "rasgado", "zoom_previo": {"escala": 1.12, "x": 540, "y": 800}}, {"en": 7.0, "tipo": "destello"}]
  en            segundo del corte REAL en la base (cuadro / 30; revísalo con --solo-cuadros). El rasgado dura 18 cuadros desde el corte; el destello, 9 alrededor de él.
  zoom_previo   zoom de la EDL que termina justo en el corte (coordenadas base 1080x1920): evita un salto de la toma vieja.
El audio se copia sin tocarlo. Referencia: referencias/estilos/calmed-ref (rasgado de ~18 cuadros, destello de ~6).
"""
import json, os, subprocess, sys
import cv2
import numpy as np

FPS, N_RASGADO = 30, 18
DESTELLO = {-3: .22, -2: .5, -1: .85, 0: 1., 1: .85, 2: .62, 3: .42, 4: .24, 5: .1}


def ruido(rng, w, h, sigma):
    m = max(1, int(sigma / 3))
    r = cv2.GaussianBlur(rng.standard_normal((h // m + 8, w // m + 8)).astype(np.float32), (0, 0), sigma / m)
    r = cv2.resize(r, (w, h), interpolation=cv2.INTER_CUBIC)
    return r / (np.abs(r).max() + 1e-6)


def mapa_rasgado(w, h, semilla):
    """Momento (0..1) en que se arranca cada punto: cuatro tirones diagonales con punta redonda y borde irregular."""
    rng = np.random.default_rng(semilla)
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    x, y = x / w, y / w
    a = np.deg2rad(-52)
    largo, cruz = x * np.cos(a) + y * np.sin(a), -x * np.sin(a) + y * np.cos(a)
    largo = (largo - largo.min()) / np.ptp(largo)
    cruz = (cruz - cruz.min()) / np.ptp(cruz)
    cruz = cruz + .035 * ruido(rng, w, h, w / 6) + .007 * ruido(rng, w, h, w / 60)
    n = 4
    t = np.full((h, w), 9., np.float32)
    for k in range(n):
        centro, medio = (k + .5) / n, .5 / n
        d = (cruz - centro) / medio
        if k == 0: d = np.where(d < 0, 0, d)
        if k == n - 1: d = np.where(d > 0, 0, d)
        l = largo if k % 2 == 0 else 1 - largo
        t = np.minimum(t, k * .17 + l * .42 + .16 * d ** 2)
    t += .012 * ruido(rng, w, h, w / 40) + .004 * ruido(rng, w, h, w / 200)
    return (t - t.min()) / np.ptp(t)


def rasgar(vieja, nueva, t, p, grano):
    h, w = vieja.shape[:2]
    papel = (t > p).astype(np.uint8)
    if not papel.any(): return nueva
    dist = cv2.distanceTransform(papel, cv2.DIST_L2, 5)
    borde = w * (.011 + .008 * grano)
    suave = lambda m: cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1)[..., None]
    m_papel, m_blanco = suave(papel), suave(papel & (dist < borde))
    sombra = cv2.GaussianBlur(papel.astype(np.float32), (0, 0), w * .012)
    sombra = np.roll(sombra, int(w * .008), 0)[..., None]
    blanco = (246 + 8 * grano)[..., None] * np.array([.97, .985, 1.], np.float32)
    encima = vieja * (1 - m_blanco) + blanco * m_blanco
    return np.clip(nueva * (1 - .55 * sombra) * (1 - m_papel) + encima * m_papel, 0, 255)


def destello(img, i, avance):
    h, w = img.shape[:2]
    y, x = np.mgrid[0:h:8, 0:w:8].astype(np.float32)
    cx, cy = w * (-.1 + 1.2 * avance), h * (.25 + .35 * avance)
    d = np.sqrt(((x - cx) / w) ** 2 + ((y - cy) / (h * .75)) ** 2)
    halo, nucleo = np.exp(-(d / .75) ** 2), np.exp(-(d / .38) ** 2)
    luz = halo[..., None] * np.array([.10, .48, 1.], np.float32) + nucleo[..., None] * np.array([.8, .75, .4], np.float32) + .35 * i ** 3
    luz = cv2.resize(np.clip(luz * i, 0, 1), (w, h), interpolation=cv2.INTER_LINEAR)
    return 255 - (255 - img) * (1 - luz)


def con_zoom(img, z):
    if not z: return img
    h, w = img.shape[:2]
    e, ox, oy = z['escala'], z['x'] * w / 1080, z['y'] * h / 1920
    return cv2.warpAffine(img, np.float32([[e, 0, ox * (1 - e)], [0, e, oy * (1 - e)]]), (w, h), flags=cv2.INTER_CUBIC)


def main():
    base, plan, salida = sys.argv[1:4]
    solo = sys.argv[5] if len(sys.argv) > 5 and sys.argv[4] == '--solo-cuadros' else None
    plan = json.load(open(plan, encoding='utf8'))
    c = cv2.VideoCapture(base); W, H = int(c.get(3)), int(c.get(4)); c.release()
    if solo: W, H = W // 4, H // 4  # la vista previa se calcula en pequeño: tarda segundos
    rasg = {round(p['en'] * FPS): p for p in plan if p['tipo'] == 'rasgado'}
    dest = {round(p['en'] * FPS) for p in plan if p['tipo'] == 'destello'}
    if len(rasg) + len(dest) != len(plan): sys.exit('tipo desconocido en el plan (rasgado | destello)')
    ent = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', base, '-map', '0:v:0', '-vf', f'scale={W}:{H}:in_color_matrix=bt709:in_range=tv,format=bgr24', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    sal = None
    if solo: os.makedirs(solo, exist_ok=True)
    else:
        bt = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
        sal = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', base, '-map', '0:v', '-map', '1:a?', '-c:a', 'copy',
                                '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', *bt, '-movflags', '+faststart', salida], stdin=subprocess.PIPE)
    f, previo, activo = 0, None, None
    while True:
        b = ent.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        img = np.frombuffer(b, np.uint8).reshape(H, W, 3); tocado = False
        if f in rasg and previo is not None:
            w, h = W // 2, H // 2
            t = cv2.resize(mapa_rasgado(w, h, f), (W, H), interpolation=cv2.INTER_CUBIC)
            g = ruido(np.random.default_rng(f + 1), W, H, W / 90)
            activo = (f, con_zoom(previo, rasg[f].get('zoom_previo')).astype(np.float32), t, g)
        crudo = img
        if activo and f < activo[0] + N_RASGADO:
            x = (f - activo[0] + 1) / (N_RASGADO + 1)
            img = rasgar(activo[1], img.astype(np.float32), activo[2], x ** 1.15, activo[3]).astype(np.uint8); tocado = True
        for d in dest:
            if f - d in DESTELLO:
                img = np.clip(destello(img.astype(np.float32), DESTELLO[f - d], (f - d + 3) / 8), 0, 255).astype(np.uint8); tocado = True
        if sal: sal.stdin.write(img.tobytes())
        elif tocado: cv2.imwrite(f'{solo}/{f:04}.jpg', img)
        previo = crudo; f += 1
    if sal:
        sal.stdin.close()
        if sal.wait(): sys.exit('ffmpeg no pudo escribir la salida')
    print(f'{f} cuadros, {len(rasg)} rasgados, {len(dest)} destellos')


if __name__ == '__main__': main()
