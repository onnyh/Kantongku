"""Membuat gambar ikon aplikasi Kantongku (dijalankan otomatis oleh GitHub Actions)."""
import os
from PIL import Image, ImageDraw

S = 1024
teal = (15, 118, 110, 255)
os.makedirs("assets", exist_ok=True)

fg = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(fg)
d.rounded_rectangle((250, 330, 774, 700), radius=70, fill=(255, 255, 255, 255))
d.rounded_rectangle((250, 290, 700, 400), radius=50, fill=(204, 251, 241, 255))
d.rounded_rectangle((590, 470, 774, 590), radius=50, fill=(15, 118, 110, 255))
d.ellipse((650, 505, 710, 565), fill=(255, 255, 255, 255))
d.ellipse((330, 200, 470, 340), fill=(251, 191, 36, 255))
d.ellipse((355, 225, 445, 315), outline=(255, 255, 255, 255), width=10)

bg = Image.new("RGBA", (S, S), teal)
bg.save("assets/icon-background.png")
fg.save("assets/icon-foreground.png")
only = bg.copy()
only.alpha_composite(fg)
only.save("assets/icon-only.png")
print("ikon dibuat")
