from PIL import Image, ImageOps
import os
from pathlib import Path
import json

root = Path(__file__).resolve().parent.parent
public = root / 'public'
public.mkdir(parents=True, exist_ok=True)
logo_path = public / 'logo-img.png'
if not logo_path.exists():
    raise FileNotFoundError(f"Logo not found: {logo_path}")
img = Image.open(logo_path).convert('RGBA')

sizes = {
    'favicon-16x16.png': 16,
    'favicon-32x32.png': 32,
    'apple-touch-icon.png': 180,
    'android-chrome-192x192.png': 192,
    'android-chrome-512x512.png': 512,
}
for name, size in sizes.items():
    img2 = ImageOps.contain(img, (size, size))
    bg = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    bg.paste(img2, ((size - img2.width) // 2, (size - img2.height) // 2), img2)
    bg.save(public / name)

ico_sizes = [16, 32, 48, 64]
ico_images = []
for size in ico_sizes:
    img2 = ImageOps.contain(img, (size, size))
    bg = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    bg.paste(img2, ((size - img2.width) // 2, (size - img2.height) // 2), img2)
    ico_images.append(bg)
ico_images[0].save(public / 'favicon.ico', save_all=True, append_images=ico_images[1:], format='ICO')

manifest = {
    'name': 'Growth Grid Digital',
    'short_name': 'GrowthGrid',
    'description': 'Growth Grid Digital builds futuristic websites, branding systems, cinematic visuals, AI-powered marketing, and scalable digital experiences for modern brands.',
    'icons': [
        {'src': '/android-chrome-192x192.png', 'sizes': '192x192', 'type': 'image/png'},
        {'src': '/android-chrome-512x512.png', 'sizes': '512x512', 'type': 'image/png'}
    ],
    'theme_color': '#00d9ff',
    'background_color': '#000000',
    'display': 'standalone',
    'scope': '/',
    'start_url': '/'
}
with open(public / 'manifest.webmanifest', 'w', encoding='utf-8') as f:
    json.dump(manifest, f, indent=2)
print('favicon assets created')
