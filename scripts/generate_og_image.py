from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path

root = Path(__file__).resolve().parent.parent
public = root / 'public'
public.mkdir(parents=True, exist_ok=True)
logo_path = public / 'logo-img.png'
if not logo_path.exists():
    raise FileNotFoundError(f"Logo not found: {logo_path}")

background = Image.new('RGB', (1200, 630), (6, 11, 29))
draw = ImageDraw.Draw(background)

# Add subtle radial glow
for i, alpha in enumerate(range(8, 0, -1), start=1):
    radius = 520 + i * 10
    overlay = Image.new('RGBA', background.size, (0, 217, 255, int(12 * alpha)))
    background = Image.alpha_composite(background.convert('RGBA'), overlay).convert('RGB')

# Paste logo
logo = Image.open(logo_path).convert('RGBA')
logo = ImageOps.contain(logo, (260, 260))
logo_pos = ((1200 - logo.width) // 2, 90)
background.paste(logo, logo_pos, logo)

# Add text
try:
    font_large = ImageFont.truetype('arial.ttf', 56)
    font_small = ImageFont.truetype('arial.ttf', 32)
except Exception:
    font_large = ImageFont.load_default()
    font_small = ImageFont.load_default()

text = 'Growth Grid Digital'
subtitle = 'AI-Powered Digital Experiences'
text_bbox = draw.textbbox((0, 0), text, font=font_large)
w = text_bbox[2] - text_bbox[0]
draw.text(((1200 - w) / 2, 390), text, font=font_large, fill=(255,255,255))
subtitle_bbox = draw.textbbox((0, 0), subtitle, font=font_small)
w2 = subtitle_bbox[2] - subtitle_bbox[0]
draw.text(((1200 - w2) / 2, 470), subtitle, font=font_small, fill=(173, 216, 255))

background.save(public / 'og-image.png', quality=95)
background.save(public / 'twitter-image.png', quality=95)
print('generated og-image.png and twitter-image.png')
