"""Cuts licensed stock photos (white or plain background) out to transparent WebP.

usage: python3 cut.py <folder with <asset id>.jpg> <output folder> [names...]

The originals are not in the repository. Their Adobe Stock ids are in ITEMS and
in SOURCES.md. Needs numpy, pillow and scipy.
"""
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

# name: asset id, then options
#   t      distance from the background colour that still counts as background
#   shadow (max saturation, min brightness) of a soft shadow to drop with it
#   holes  enclosed background areas of at least this many pixels become clear
#   rot    degrees anticlockwise; "v" stands the object upright, "V" upside down
#   crop   part of the photo to use, as fractions (left, top, right, bottom)
#   poly   hand-drawn outline, then holes, for objects as pale as their background;
#          in 750ths of "box", the part of the photo it was drawn on
#   key    background colour, when it is not white
ITEMS = {
    "backpack": dict(id=663851688, holes=250),
    "chair": dict(id=1694977834, holes=60, shadow=(8, 225)),
    "notebook-blue": dict(id=214380052, shadow=(24, 170), holes=400),
    "notebook": dict(id=546470657, holes=400),
    "pen": dict(id=385589373, rot=48, t=8),
    "eraser": dict(id=245687283, shadow=(14, 200)),
    "marker": dict(id=1684491141, rot=14),
    "pencils": dict(id=528576259, holes=120),
    "felt-pens": dict(id=523261493, shadow=(20, 120)),
    "brush": dict(id=805166316, rot=36),
    "brush-red": dict(id=1754478475, rot=-52),
    "calculator": dict(id=1908505880),
    "ruler": dict(id=631295395, holes=60),
    "paper": dict(id=278075620, box=(.15, 0, .8, 1), poly=[[
        (68, 238), (411, 59), (560, 217), (633, 293), (643, 283), (654, 278), (658, 300), (663, 345), (672, 400), (673, 430),
        (667, 461), (650, 490), (614, 523), (560, 558), (412, 659)]]),
    "paper-stack": dict(id=534934339, box=(.1, .2, .9, .9), poly=[[
        (110, 97), (250, 94), (380, 77), (470, 60), (500, 49), (632, 113), (618, 120), (621, 160), (619, 230),
        (612, 300), (609, 350), (611, 385), (610, 500), (608, 585), (598, 615), (450, 710), (350, 688), (250, 657),
        (93, 608), (98, 580), (100, 540), (101, 480), (97, 365), (97, 345), (103, 345), (110, 300), (110, 230), (113, 160), (105, 135)]]),
    "stapler": dict(id=360347916, box=(.2, .2, 1, .9), poly=[[
        (110, 225), (113, 165), (120, 145), (132, 132), (160, 122), (230, 135), (400, 176), (560, 218), (650, 253),
        (678, 280), (690, 310), (697, 350), (697, 420), (690, 450), (679, 461), (642, 454), (634, 470), (634, 500),
        (631, 523), (560, 558), (420, 598), (290, 638), (240, 647), (175, 660), (140, 657), (95, 627), (80, 590),
        (86, 552), (130, 536), (205, 522), (215, 507), (330, 490), (455, 470), (464, 448), (330, 439), (190, 436),
        (170, 424), (166, 400), (176, 310), (156, 280), (151, 264), (118, 243)],
        [(223, 281), (300, 299), (440, 337), (466, 374), (380, 361), (229, 343)]]),
    "scissors": dict(id=321511063, holes=900, rot=50),
    "binder": dict(id=463617872),
    "binders": dict(id=752380351),
    "sticky": dict(id=535939363),
    "clip-red": dict(id=600827423, holes=100, rot=55),
    "clip": dict(id=1726978946, holes=100),
    "lamp": dict(id=329977651, holes=700),
    "gift": dict(id=294696775, shadow=(14, 190)),
    "watercolours": dict(id=1469918549, crop=(0, 0, 1, .66)),
    "pushpin": dict(id=1866601746, rot=-20),
    "plane": dict(id=1597592718, rot=30),
    "flat-notebook": dict(id=214380052, shadow=(24, 170), holes=400),
    "flat-pencil": dict(id=747957336, rot="V"),
    "flat-pen": dict(id=385589373, rot="V", t=8),
    "flat-marker": dict(id=1684491141, rot="V"),
    "flat-brush": dict(id=1754478475, rot="V"),
    "flat-ruler": dict(id=631295395, holes=60, rot="v"),
    "flat-scissors": dict(id=321511063, holes=900, rot="V"),
    "flat-calculator": dict(id=523609381),
    "flat-eraser": dict(id=245687283, shadow=(14, 200), rot="v"),
    "flat-sticky": dict(id=535939363),
    "flat-clip": dict(id=600827423, holes=100, rot="v"),
}
LONG_SIDE = 900


def cut(im: Image.Image, o: dict) -> Image.Image:
    if "crop" in o:
        w, h = im.size
        c = o["crop"]
        im = im.crop((int(c[0] * w), int(c[1] * h), int(c[2] * w), int(c[3] * h)))
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    key = np.array(o.get("key", (255, 255, 255)), np.float32)

    if "poly" in o:
        big = Image.new("L", (w * 3, h * 3))
        x0, y0, x1, y1 = o["box"]
        for i, ring in enumerate(o["poly"]):
            pts = [((x0 + px / 750 * (x1 - x0)) * w * 3, (y0 + py / 750 * (y1 - y0)) * h * 3) for px, py in ring]
            ImageDraw.Draw(big).polygon(pts, fill=0 if i else 255)
        alpha = np.asarray(big.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
        return Image.fromarray(np.dstack([a, alpha * 255]).astype(np.uint8), "RGBA")

    d = np.abs(a - key).max(axis=2)
    back = d < o.get("t", 10)
    if "shadow" in o:
        sat, low = o["shadow"]
        back |= (a.max(axis=2) - a.min(axis=2) < sat) & (a.min(axis=2) > low)
    lab, _ = nd.label(back)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    keep = set(edge.tolist()) - {0}
    if "holes" in o:
        strict, n = nd.label(d < 6)
        size = np.bincount(strict.ravel())
        for i in np.nonzero(size >= o["holes"])[0]:
            if i:
                keep |= set(np.unique(lab[strict == i]).tolist()) - {0}
    back = np.isin(lab, list(keep))

    # drop specks, keep the object
    solid, n = nd.label(~back)
    size = np.bincount(solid.ravel())
    size[0] = 0
    back |= size[solid] < size.max() * 0.004

    # Edge pixels are a mix of object and background: work out how much of each,
    # then take the background colour back out so no pale rim is left.
    inner = nd.binary_erosion(~back, iterations=2)
    near = nd.distance_transform_edt(~inner, return_distances=False, return_indices=True)
    solid_colour = a[near[0], near[1]]
    diff = solid_colour - key
    mix = ((a - key) * diff).sum(axis=2) / np.maximum((diff**2).sum(axis=2), 400)
    alpha = np.where(inner, 1, np.where(nd.binary_dilation(~back), np.clip(mix, 0, 1), 0))
    alpha[back & (alpha < 0.12)] = 0
    rgb = np.where(inner[..., None], a, solid_colour)
    return Image.fromarray(np.dstack([rgb, alpha * 255]).round().astype(np.uint8), "RGBA")


def turn(im: Image.Image, rot) -> Image.Image:
    if isinstance(rot, str):
        ys, xs = np.nonzero(np.asarray(im)[..., 3] > 128)
        vals, vecs = np.linalg.eigh(np.cov(xs, ys))
        x, y = vecs[:, 1]
        rot = math.degrees(math.atan2(y, x)) + (90 if rot == "v" else -90)
    if not rot:
        return im
    pre = im.convert("RGBa").rotate(rot, Image.BICUBIC, expand=True)
    return pre.convert("RGBA")


def main(src: Path, out: Path, only: list[str]):
    listed = out / "sizes.json"
    sizes = json.loads(listed.read_text()) if only and listed.exists() else {}
    for name, o in ITEMS.items():
        if only and name not in only:
            continue
        im = turn(cut(Image.open(src / f"{o['id']}.jpg").convert("RGB"), o), o.get("rot", 0))
        im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())
        if max(im.size) > LONG_SIDE:
            pre = im.convert("RGBa")
            pre.thumbnail((LONG_SIDE, LONG_SIDE), Image.LANCZOS)
            im = pre.convert("RGBA")
        im.save(out / f"{name}.webp", quality=86, method=6)
        sizes[name] = im.size
    listed.write_text(json.dumps(sizes, indent=2))


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:])
