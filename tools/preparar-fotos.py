"""Gera as versões AVIF (640, 800, 1024, 1280, 1600 px) das fotos de uma pasta e mostra largura/altura.
Uso:  python tools/preparar-fotos.py pasta-com-os-jpgs      (requer: pip install pillow)"""
import sys, os
from PIL import Image

LARGURAS = (640, 800, 1024, 1280, 1600)
pasta = sys.argv[1] if len(sys.argv) > 1 else "fotos"
saida = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img")
os.makedirs(saida, exist_ok=True)
for nome in sorted(os.listdir(pasta)):
    base, ext = os.path.splitext(nome)
    if ext.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
        continue
    im = Image.open(os.path.join(pasta, nome)).convert("RGB")
    for w in LARGURAS:
        r = im if w >= im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(saida, f"{base}-{w}.avif"), "AVIF", quality=62, speed=3)
    w1600 = min(1600, im.width)
    print(f'{base}: arquivo: "{base}", largura: {w1600}, altura: {round(im.height * w1600 / im.width)}')
