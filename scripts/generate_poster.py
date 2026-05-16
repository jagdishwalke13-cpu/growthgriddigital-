#!/usr/bin/env python3
"""Generate a minimal placeholder poster image for video playback."""
from PIL import Image
import os

# Create public folder if it doesn't exist
os.makedirs('public', exist_ok=True)

# Create a simple dark placeholder (1x1 pixel, solid dark color)
# This minimizes file size while providing a poster frame
img = Image.new('RGB', (1, 1), color=(11, 11, 12))  # #0B0B0C
img.save('public/placeholder-dark.jpg', 'JPEG', optimize=True, quality=85)

print('created public/placeholder-dark.jpg')
