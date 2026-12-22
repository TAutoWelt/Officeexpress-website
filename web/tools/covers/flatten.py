"""Flattens the existing 3D catalogue mock-ups (../src/assets/covers) into straight front covers.

All mock-ups share one template, so a single perspective + edge-curve correction fits them all.
The artwork itself is untouched. Usage (from web/): python3 tools/covers/flatten.py   (needs Pillow, numpy)
"""
import os
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "../../../src/assets/covers")
OUT = os.path.join(HERE, "../../public/images/covers")
W, H = 600, 848
CORNERS = [(153, 35), (484, 26), (743, 380), (316, 552)]  # TL TR BR BL
TOP = [(180, 35), (240, 37), (300, 36), (360, 34), (420, 31), (470, 27)]
BOTTOM = [(350, 540), (410, 521), (470, 500), (530, 478), (590, 454), (650, 428), (700, 403)]
RIGHT = [(507, 65), (530, 100), (553, 135), (577, 170), (602, 205), (627, 240), (654, 275), (682, 310), (712, 345)]
SHIFT = {"parker": (-9, 12), "optima": (3, 0)}


def homography(dst):
    a, b = [], []
    for (u, v), (x, y) in zip([(0, 0), (1, 0), (1, 1), (0, 1)], dst):
        a += [[u, v, 1, 0, 0, 0, -u * x, -v * x], [0, 0, 0, u, v, 1, -u * y, -v * y]]
        b += [x, y]
    return np.append(np.linalg.solve(np.array(a, float), np.array(b, float)), 1).reshape(3, 3)


M = homography(CORNERS)


def project(m, x, y):
    q = m @ np.array([x, y, 1.0])
    return q[0] / q[2], q[1] / q[2]


def edge(points, base):
    uv = [project(np.linalg.inv(M), *p) for p in points]
    u = [0, *[p[0] for p in uv], 1]
    v = [base, *[p[1] for p in uv], base]
    return np.polyfit(u, v, 4)


top, bottom = edge(TOP, 0), edge(BOTTOM, 1)
_r = [project(np.linalg.inv(M), *p) for p in RIGHT]
right = np.polyfit([0, *[p[1] for p in _r], 1], [0.995, *[p[0] - 0.004 for p in _r], 0.995], 4)


def src(u, v, d):
    u = u * np.polyval(right, v)
    t, b = np.polyval(top, u), np.polyval(bottom, u)
    x, y = project(M, u, t + v * (b - t))
    return x + d[0], y + d[1]


N = 40
os.makedirs(OUT, exist_ok=True)
for f in sorted(os.listdir(SRC)):
    name = f[:-5]
    im = Image.open(os.path.join(SRC, f)).convert("RGB")
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    d = SHIFT.get(name, (0, 0))
    mesh = []
    for i in range(N):
        for j in range(N):
            c = [(i / N, j / N), (i / N, (j + 1) / N), ((i + 1) / N, (j + 1) / N), ((i + 1) / N, j / N)]
            quad = [2 * k for u, v in c for k in src(u, v, d)]
            mesh.append(((i * W // N, j * H // N, (i + 1) * W // N, (j + 1) * H // N), quad))
    flat = im.transform((W, H), Image.MESH, mesh, Image.BICUBIC)
    flat = flat.filter(ImageFilter.UnsharpMask(1.2, 60, 2))
    flat.save(os.path.join(OUT, f), quality=86)
    small = flat.resize((1, 1), Image.BOX).getpixel((0, 0))
    print(name, "#%02x%02x%02x" % small)
