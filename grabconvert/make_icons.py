"""Generates the flat app icons (png/ico). Run automatically by install_linux.sh."""
from pathlib import Path
from PIL import Image, ImageDraw
S = 1024; out = Path(__file__).parent / "static"
icon = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(icon)
d.rounded_rectangle((0, 0, S - 1, S - 1), 230, fill=(31, 211, 122, 255))
k = (11, 11, 11, 255)
d.rounded_rectangle((452, 215, 572, 560), 30, fill=k)
d.polygon([(290, 500), (734, 500), (512, 770)], fill=k)
d.rounded_rectangle((280, 800, 744, 862), 31, fill=k)
icon.resize((512, 512), Image.LANCZOS).save(out / "icon.png")
icon.resize((192, 192), Image.LANCZOS).save(out / "icon-192.png")
icon.save(out / "icon.ico", sizes=[(s, s) for s in (16, 32, 48, 64, 128, 256)])
print("icons ok")
