# Builds the Creative Posting mockup preview from the OutSmartt laptop photo.
#   python3 src/composite.py   (run from design/creative-posting-mockup)
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np

BASE = "../../public/assets/outsmartt-preview.png"
base = Image.open(BASE).convert("RGB")
W, H = base.size

# --- 1. Warm grade: map luminance onto a cream/terracotta ramp (was sage).
arr = np.asarray(base).astype(np.float32) / 255
lum = arr @ np.array([0.299, 0.587, 0.114])
stops = np.array([0.0, 0.35, 0.7, 1.0])
cols = np.array([[0.10, 0.08, 0.07], [0.45, 0.37, 0.32], [0.83, 0.75, 0.69], [0.98, 0.95, 0.92]])
graded = np.stack([np.interp(lum, stops, cols[:, c]) for c in range(3)], -1)
STRENGTH = 0.65  # higher = warmer scene, but the silver laptop turns rose-gold past ~0.7
out = arr * (1 - STRENGTH) + graded * STRENGTH
img = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))

# --- 2. Laptop screen: warp the rendered screen into the display quad.
quad = [(608, 442), (1792, 442), (1788, 1200), (612, 1200)]  # TL, TR, BR, BL in the photo
screen = Image.open("laptop-screen.png").convert("RGB")

def perspective_coeffs(src, dst):
    m = []
    for (x, y), (u, v) in zip(dst, src):
        m.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); m.append([0, 0, 0, x, y, 1, -v * x, -v * y])
    return np.linalg.solve(np.array(m, float), np.array([c for p in src for c in p], float)).tolist()

sw, sh = screen.size
coeffs = perspective_coeffs([(0, 0), (sw, 0), (sw, sh), (0, sh)], quad)
warped = screen.transform((W, H), Image.PERSPECTIVE, coeffs, Image.BICUBIC)
mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(mask).polygon(quad, fill=255)
# Keep the camera notch: wherever the original top strip is dark, don't paste.
orig_l = base.convert("L")
notch = orig_l.crop((1100, 436, 1300, 480)).point(lambda v: 255 if v < 90 else 0)
mask.paste(0, (1100, 436), notch)
img.paste(warped, (0, 0), mask)

# Faint glass sheen so the screen sits in the photo.
sheen = Image.new("RGB", (W, H), (255, 245, 235))
sheen_mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(sheen_mask).polygon([(608, 442), (1300, 442), (900, 1200), (612, 1200)], fill=18)
sheen_mask = ImageChops.multiply(sheen_mask.filter(ImageFilter.GaussianBlur(120)), mask)
img = Image.composite(sheen, img, sheen_mask)

img.save("preview-laptop.png")
print("saved preview-laptop.png", img.size)

# --- 3. Phone: drawn at 4x and scaled down for clean edges.
S = 4
PW, PH = 262, 540                 # phone size in the photo
CX, BOTTOM = 1960, 1530           # centre x and bottom edge on the desk
px0, py0 = CX - PW // 2, BOTTOM - PH
w, h = PW * S, PH * S
R = int(0.145 * w)                # corner radius, as on a modern iPhone

phone = Image.new("RGBA", (w, h), (0, 0, 0, 0))
d = ImageDraw.Draw(phone)

# Metal frame: silver, lit from the upper left.
frame = np.zeros((h, w, 4), np.float32)
xs = np.linspace(0, 1, w)[None, :]; ys = np.linspace(0, 1, h)[:, None]
shade = 0.88 - 0.30 * xs ** 1.5 - 0.10 * ys + 0.07 * np.exp(-((xs - 0.06) ** 2) / 0.002)
frame[..., 0] = shade * 0.93; frame[..., 1] = shade * 0.91; frame[..., 2] = shade * 0.89; frame[..., 3] = 1
frame_img = Image.fromarray((np.clip(frame, 0, 1) * 255).astype(np.uint8))
fmask = Image.new("L", (w, h), 0); ImageDraw.Draw(fmask).rounded_rectangle((0, 0, w - 1, h - 1), R, fill=255)
phone.paste(frame_img, (0, 0), fmask)
# Thin dark line between frame and glass, then the black bezel.
t = int(0.022 * w)
d.rounded_rectangle((t, t, w - 1 - t, h - 1 - t), R - t, fill=(28, 28, 30, 255))
d.rounded_rectangle((t + S, t + S, w - 1 - t - S, h - 1 - t - S), R - t - S, fill=(6, 6, 7, 255))
# Screen.
b = t + int(0.042 * w)
sx0, sy0, sx1, sy1 = b, b, w - b, h - b
scr = Image.open("phone-screen.png").convert("RGB").resize((sx1 - sx0, sy1 - sy0), Image.LANCZOS)
smask = Image.new("L", scr.size, 0); ImageDraw.Draw(smask).rounded_rectangle((0, 0, scr.size[0] - 1, scr.size[1] - 1), R - b, fill=255)
phone.paste(scr, (sx0, sy0), smask)
# Dynamic Island.
iw, ih = int(0.33 * w), int(0.036 * h)
iy = sy0 + int(0.016 * h)
d.rounded_rectangle((w // 2 - iw // 2, iy, w // 2 + iw // 2, iy + ih), ih // 2, fill=(0, 0, 0, 255))
# Side buttons (left: action + volume, right: power), drawn as slim metal bumps.
for y0, y1 in ((0.19, 0.24), (0.29, 0.37), (0.40, 0.48)):
    d.rounded_rectangle((-S, int(y0 * h), 2 * S, int(y1 * h)), S, fill=(190, 186, 182, 255))
d.rounded_rectangle((w - 2 * S, int(0.30 * h), w + S, int(0.44 * h)), S, fill=(150, 146, 142, 255))
# Glass reflection: a soft diagonal sheen from the upper left.
gl = Image.new("L", (w, h), 0)
ImageDraw.Draw(gl).polygon([(0, 0), (int(0.75 * w), 0), (0, int(0.55 * h))], fill=34)
gl = gl.filter(ImageFilter.GaussianBlur(60 * S // 4))
glass_mask = Image.new("L", (w, h), 0); glass_mask.paste(gl.crop((sx0, sy0, sx1, sy1)), (sx0, sy0), smask)
phone = Image.composite(Image.new("RGBA", (w, h), (255, 250, 245, 255)), phone, glass_mask)
phone = phone.resize((PW, PH), Image.LANCZOS)

# Shadows on the desk: light from the upper left, so the shadow falls back and to the right.
shadow = Image.new("L", (W, H), 0)
sd = ImageDraw.Draw(shadow)
sd.polygon([(px0 + 14, BOTTOM - 2), (px0 + PW - 6, BOTTOM - 2), (px0 + PW + 330, BOTTOM - 95), (px0 + 150, BOTTOM - 110)], fill=150)
shadow = shadow.filter(ImageFilter.GaussianBlur(22))
# Ambient occlusion: a soft darkening close around the base.
ao = Image.new("L", (W, H), 0)
ImageDraw.Draw(ao).ellipse((px0 - 30, BOTTOM - 26, px0 + PW + 60, BOTTOM + 14), fill=120)
shadow = ImageChops.lighter(shadow, ao.filter(ImageFilter.GaussianBlur(16)))
contact = Image.new("L", (W, H), 0)
ImageDraw.Draw(contact).rounded_rectangle((px0 + 8, BOTTOM - 5, px0 + PW - 6, BOTTOM + 5), 5, fill=235)
contact = contact.filter(ImageFilter.GaussianBlur(5))
dark = Image.new("RGB", (W, H), (58, 44, 38))
img = Image.composite(dark, img, ImageChops.lighter(shadow, contact))
img.paste(phone, (px0, py0), phone)

img.save("preview.png")
print("saved preview.png", img.size)
