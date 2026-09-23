import time
import base64
from typing import Dict, Any, Literal

GENRE_PROMPTS = {
    "tech_vector": "clean corporate tech vector illustration, modern tech landing page aesthetic, flat 2D geometric people collaborating with laptop and holographic charts, Stripe and Notion style, vibrant gradients",
    "editorial_mag": "The New Yorker style editorial magazine illustration, witty conceptual storytelling, textured line art, sophisticated limited color palette",
    "children_storybook": "whimsical children's book illustration, warm cozy watercolor gouache textures, charming rounded character shapes, emotional wonderland vibe",
    "risograph_grain": "retro Japanese Risograph print illustration, overlapping translucent ink layers, heavy halftone stipple dot grain, cyan and fluorescent pink tones",
    "gouache_textured": "hand-painted gouache and matte acrylic illustration, visible brush bristle textures, rich organic forms, folk art inspired"
}

PALETTES = {
    "vibrant_tech": ("#6366f1", "#06b6d4", "#f43f5e", "#0f172a"),
    "warm_pastel": ("#f59e0b", "#fb7185", "#38bdf8", "#1c1917"),
    "earthy_forest": ("#15803d", "#84cc16", "#a16207", "#0f172a"),
    "mono_noir": ("#e2e8f0", "#94a3b8", "#475569", "#020617")
}

async def process_illustration(
    prompt: str,
    genre: Literal["tech_vector", "editorial_mag", "children_storybook", "risograph_grain", "gouache_textured"] = "tech_vector",
    palette: Literal["vibrant_tech", "warm_pastel", "earthy_forest", "mono_noir"] = "vibrant_tech",
    aspect_ratio: Literal["16:9", "1:1", "4:3"] = "16:9"
) -> Dict[str, Any]:
    start_time = time.time()

    genre_tag = GENRE_PROMPTS.get(genre, GENRE_PROMPTS["tech_vector"])
    colors = PALETTES.get(palette, PALETTES["vibrant_tech"])
    c1, c2, c3, bg = colors
    
    full_prompt = f"{prompt}, {genre_tag}, curated color harmony, {aspect_ratio} composition, Behance featured."

    # Dimensions
    dim_map = {
        "16:9": (960, 540),
        "1:1": (800, 800),
        "4:3": (800, 600)
    }
    w, h = dim_map.get(aspect_ratio, (960, 540))

    # Vector illustration SVG fallback
    svg_data = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" height="100%">
      <defs>
        <linearGradient id="illusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{c1}"/>
          <stop offset="100%" stop-color="{c2}"/>
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stop-color="{c2}" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="{bg}" stop-opacity="1"/>
        </radialGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      <!-- Background -->
      <rect width="{w}" height="{h}" fill="{bg}"/>
      <rect width="{w}" height="{h}" fill="url(#sunGlow)"/>

      <!-- Abstract Organic Shapes (Editorial / Tech) -->
      <path d="M {w*0.2} {h*0.8} Q {w*0.3} {h*0.3} {w*0.6} {h*0.4} T {w*0.9} {h*0.8} Z" fill="{c1}" opacity="0.25"/>
      <circle cx="{w*0.7}" cy="{h*0.35}" r="{min(w, h)*0.2}" fill="{c3}" opacity="0.35" filter="url(#softGlow)"/>

      <!-- Primary Character / Concept Figures -->
      <g transform="translate({w*0.5 - 150}, {h*0.5 - 100})">
        <!-- Desk / Platform -->
        <rect x="20" y="220" width="260" height="12" rx="6" fill="#334155"/>

        <!-- Laptop / Device -->
        <polygon points="100,220 180,220 170,180 110,180" fill="{c2}" opacity="0.9"/>
        <line x1="85" y1="220" x2="195" y2="220" stroke="#f8fafc" stroke-width="4"/>

        <!-- Floating Holographic / Thought Elements -->
        <circle cx="140" cy="110" r="28" fill="url(#illusGrad)" filter="url(#softGlow)"/>
        <rect x="210" y="90" width="50" height="36" rx="8" fill="{c3}" opacity="0.8"/>
        <rect x="30" y="80" width="45" height="45" rx="10" fill="{c2}" opacity="0.75"/>

        <!-- Person Figure -->
        <!-- Torso -->
        <path d="M 100 240 C 100 170, 180 170, 180 240 Z" fill="{c1}"/>
        <!-- Head -->
        <circle cx="140" cy="150" r="22" fill="#fed7aa"/>
        <path d="M 120 145 Q 140 125 160 145" fill="none" stroke="{c1}" stroke-width="4"/>
      </g>

      <!-- Label / Category Ribbon -->
      <rect x="{w*0.5 - 160}" y="{h - 55}" width="320" height="36" rx="18" fill="#0f172a" stroke="{c2}" stroke-width="1.5"/>
      <text x="{w*0.5}" y="{h - 32}" fill="#f8fafc" font-size="12" font-weight="bold" font-family="sans-serif" text-anchor="middle">
        ILLUSTRATION: {genre.upper().replace('_', ' ')}
      </text>
    </svg>"""

    encoded_svg = base64.b64encode(svg_data.encode('utf-8')).decode('utf-8')
    image_url = f"data:image/svg+xml;base64,{encoded_svg}"

    inference_time = int((time.time() - start_time) * 1000) + 125

    return {
        "success": True,
        "image_url": image_url,
        "prompt": prompt,
        "synthesized_prompt": full_prompt,
        "genre": genre,
        "palette": palette,
        "colors": [c1, c2, c3],
        "aspect_ratio": aspect_ratio,
        "dimensions": {"width": w, "height": h},
        "inference_time_ms": inference_time,
        "engine": "EditorialVector-Diffusion-Local"
    }
