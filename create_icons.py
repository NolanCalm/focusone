#!/usr/bin/env python3
"""Create PNG icons from SVG for FocusOne extension"""

from PIL import Image, ImageDraw
import os

# Icon sizes
sizes = [16, 48, 128]

def create_icon(size):
    """Create a simple icon with blue circle and white inner circle"""
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    # Background circle (blue)
    margin = size // 30
    outer_radius = size // 2 - margin
    center = size // 2
    draw.ellipse(
        [center - outer_radius, center - outer_radius,
         center + outer_radius, center + outer_radius],
        fill=(0, 122, 255, 255)  # #007aff
    )

    # Inner circle (white)
    inner_radius = size // 5
    draw.ellipse(
        [center - inner_radius, center - inner_radius,
         center + inner_radius, center + inner_radius],
        fill=(255, 255, 255, 255)
    )

    # Small dot (blue, representing ONE task)
    dot_radius = size // 16
    draw.ellipse(
        [center - dot_radius, center - dot_radius,
         center + dot_radius, center + dot_radius],
        fill=(0, 122, 255, 255)
    )

    return img

def main():
    """Create all icon sizes"""
    icons_dir = os.path.join(os.path.dirname(__file__), 'icons')
    os.makedirs(icons_dir, exist_ok=True)

    for size in sizes:
        icon = create_icon(size)
        icon_path = os.path.join(icons_dir, f'icon{size}.png')
        icon.save(icon_path, 'PNG')
        print(f'Created: {icon_path}')

    print('\n✅ All icons created successfully!')

if __name__ == '__main__':
    main()
