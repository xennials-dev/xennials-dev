#!/usr/bin/env python3
"""Automated Dynamic OpenGraph & Social Quote Card Renderer.

Renders 1080x1080 visual quote cards for image-mandatory social networks (Instagram,
Pinterest, Dribbble) in < 0.5s without external dependencies, embedding:
1. Category badge / pill (e.g., '⚡ SOVEREIGN AI MESH')
2. Large high-impact typography for the hook/quote
3. Brand attribution and client handle
4. Character-locked avatar circle adhering to the Global Video Character Reference Doctrine
5. CTA pill with trackable short URL
"""
from __future__ import annotations

import argparse
from pathlib import Path
import sys
import textwrap

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

CHARACTERS_DIR = Path(r"C:\Users\tee\.gemini\config\assets\characters")
DEFAULT_CHARACTER = CHARACTERS_DIR / "character_03_executive_suite_suit.jpg"
DEFAULT_OUTPUT_DIR = Path(r"c:\Users\tee\.gemini\antigravity-ide\scratch\xennials-dev\public\brand-kit\quote-cards")


def get_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    """Attempts to load a clean system TrueType font or falls back gracefully."""
    font_candidates = [
        "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/tahoma.ttf",
        "C:/Windows/Fonts/calibri.ttf",
    ]
    if bold:
        font_candidates = [
            "C:/Windows/Fonts/segoeuib.ttf",
            "C:/Windows/Fonts/arialbd.ttf",
            "C:/Windows/Fonts/tahomabd.ttf",
            "C:/Windows/Fonts/calibrib.ttf",
        ] + font_candidates

    for candidate in font_candidates:
        if Path(candidate).is_file():
            try:
                return ImageFont.truetype(candidate, size)
            except Exception:
                continue
    return ImageFont.load_default()


def render_quote_card(
    quote_text: str,
    output_path: str | Path,
    category: str = "⚡ SOVEREIGN AI MESH",
    author_name: str = "Techstarz 101",
    author_handle: str = "@techstarz101",
    cta_url: str = "go.techstarz101.com/audit",
    character_path: str | Path | None = None,
) -> Path:
    """Renders a 1080x1080 high-contrast social card and saves to output_path."""
    width, height = 1080, 1080
    out_file = Path(output_path)
    out_file.parent.mkdir(parents=True, exist_ok=True)

    # 1. Base Canvas - Deep Obsidian Gradient
    card = Image.new("RGBA", (width, height), (7, 11, 22, 255))
    draw = ImageDraw.Draw(card)

    # Subtle radial glow / gradient in top-right and bottom-left
    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse([width - 450, -150, width + 450, 450], fill=(56, 189, 248, 45))  # Cyan glow
    glow_draw.ellipse([-200, height - 500, 500, height + 200], fill=(168, 85, 247, 40))  # Violet glow
    glow = glow.filter(ImageFilter.GaussianBlur(80))
    card = Image.alpha_composite(card, glow)
    draw = ImageDraw.Draw(card)

    # 2. Sleek Card Border & Inner Grid Guide
    draw.rounded_rectangle([32, 32, width - 32, height - 32], radius=32, outline=(51, 65, 85, 180), width=3)
    draw.rounded_rectangle([44, 44, width - 44, height - 44], radius=24, outline=(30, 41, 59, 120), width=1)

    # 3. Top Header: Category Pill
    font_pill = get_font(26, bold=True)
    pill_text = category.upper()
    pill_bbox = draw.textbbox((0, 0), pill_text, font=font_pill)
    pw = pill_bbox[2] - pill_bbox[0]
    ph = pill_bbox[3] - pill_bbox[1]

    px0, py0 = 80, 75
    draw.rounded_rectangle([px0, py0, px0 + pw + 40, py0 + ph + 24], radius=16, fill=(15, 23, 42, 230), outline=(56, 189, 248, 180), width=2)
    draw.text((px0 + 20, py0 + 10), pill_text, font=font_pill, fill=(56, 189, 248, 255))

    # Top-right brand watermark
    font_brand = get_font(22, bold=False)
    draw.text((width - 320, 85), "TECHSTARZ101.COM", font=font_brand, fill=(148, 163, 184, 180))

    # 4. Large Bold Quote / Headline
    font_quote = get_font(52, bold=True)
    clean_quote = quote_text.replace("\n", " ").strip()
    wrapped_lines = textwrap.wrap(clean_quote, width=28)
    if len(wrapped_lines) > 5:
        font_quote = get_font(42, bold=True)
        wrapped_lines = textwrap.wrap(clean_quote, width=34)[:6]

    start_y = 230
    line_height = 68 if font_quote.size > 46 else 56

    # Decorative left accent bar
    total_text_h = len(wrapped_lines) * line_height
    draw.rounded_rectangle([80, start_y - 5, 88, start_y + total_text_h - 10], radius=4, fill=(56, 189, 248, 255))

    for i, line in enumerate(wrapped_lines):
        line_y = start_y + (i * line_height)
        # Drop shadow
        draw.text((112, line_y + 2), line, font=font_quote, fill=(0, 0, 0, 180))
        # Text
        draw.text((110, line_y), line, font=font_quote, fill=(248, 250, 252, 255))

    # 5. Bottom Attribution Card
    bottom_y = height - 250
    draw.rounded_rectangle([80, bottom_y, width - 80, bottom_y + 150], radius=24, fill=(15, 23, 42, 220), outline=(51, 65, 85, 200), width=2)

    # 6. Character Avatar (Circle Crop)
    char_img_path = Path(character_path) if character_path else DEFAULT_CHARACTER
    if char_img_path.is_file():
        try:
            avatar = Image.open(char_img_path).convert("RGBA")
            avatar = avatar.resize((110, 110), Image.Resampling.LANCZOS)
            mask = Image.new("L", (110, 110), 0)
            mask_draw = ImageDraw.Draw(mask)
            mask_draw.ellipse((0, 0, 110, 110), fill=255)

            card.paste(avatar, (105, bottom_y + 20), mask)
            draw.ellipse([103, bottom_y + 18, 103 + 114, bottom_y + 18 + 114], outline=(56, 189, 248, 255), width=3)
        except Exception as e:
            print(f"Warning: could not render character avatar: {e}", file=sys.stderr)

    # 7. Author Details
    font_name = get_font(30, bold=True)
    font_handle = get_font(22, bold=False)
    draw.text((245, bottom_y + 35), author_name, font=font_name, fill=(255, 255, 255, 255))
    draw.text((245, bottom_y + 78), author_handle, font=font_handle, fill=(148, 163, 184, 255))

    # 8. Bottom-Right CTA Pill
    font_cta = get_font(24, bold=True)
    cta_bbox = draw.textbbox((0, 0), cta_url, font=font_cta)
    cw = cta_bbox[2] - cta_bbox[0]
    ch = cta_bbox[3] - cta_bbox[1]
    c_x1 = width - 110
    c_x0 = c_x1 - cw - 40
    c_y0 = bottom_y + 45
    c_y1 = c_y0 + ch + 28

    draw.rounded_rectangle([c_x0, c_y0, c_x1, c_y1], radius=16, fill=(30, 41, 59, 255), outline=(52, 211, 153, 220), width=2)
    draw.text((c_x0 + 20, c_y0 + 12), cta_url, font=font_cta, fill=(52, 211, 153, 255))

    # Save RGB PNG
    card.convert("RGB").save(out_file, quality=95)
    return out_file


def main():
    parser = argparse.ArgumentParser(description="Render 1080x1080 Social Quote Card")
    parser.add_argument("--text", required=True, help="Quote / hook text to render")
    parser.add_argument("--out", default=None, help="Output image file path")
    parser.add_argument("--category", default="⚡ SOVEREIGN AI MESH", help="Top badge category text")
    parser.add_argument("--author", default="Techstarz 101", help="Author display name")
    parser.add_argument("--handle", default="@techstarz101", help="Author social handle")
    parser.add_argument("--cta", default="go.techstarz101.com/audit", help="CTA destination pill")
    parser.add_argument("--character", default=str(DEFAULT_CHARACTER), help="Character image reference path")

    args = parser.parse_args()
    if not args.out:
        slug = "".join(c for c in args.text[:20] if c.isalnum() or c == "_").lower()
        args.out = str(DEFAULT_OUTPUT_DIR / f"quote_{slug}.png")

    out_path = render_quote_card(
        quote_text=args.text,
        output_path=args.out,
        category=args.category,
        author_name=args.author,
        author_handle=args.handle,
        cta_url=args.cta,
        character_path=args.character,
    )
    print(f"✅ Generated Dynamic Social Quote Card: {out_path}")


if __name__ == "__main__":
    main()

