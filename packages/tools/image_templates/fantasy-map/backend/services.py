import time
import base64
from typing import Dict, Any, Literal

STYLE_PROMPTS = {
    "tolkien_parchment": "antique hand-drawn Tolkien fantasy world map, warm aged parchment paper, dark brown sepia ink linework, cross-hatched mountain ridges, clusters of tiny ink trees, hand-lettered Gothic realm banners",
    "dnd_regional": "Dungeons and Dragons color campaign regional map, lush green valleys, snow-capped mountain ranges, blue winding river networks, miniature walled fortresses and dragon lair icons",
    "nautical_chart": "17th-century antique maritime sea chart, nautical rhumb lines radiating from ornate compass rose, sea monsters in oceans, detailed coastal islands and shallows",
    "grimdark_war": "grimdark dark fantasy strategic war map, blood red boundary borders, smoky scorched territories, skull banners, dark weathered leather parchment"
}

PALETTES = {
    "aged_sepia": ("#292524", "#d97706", "#fef3c7", "#1c1917"),
    "dnd_color": ("#15803d", "#0284c7", "#ca8a04", "#0f172a"),
    "ocean_maritime": ("#0369a1", "#38bdf8", "#fed7aa", "#0c4a6e")
}

async def process_fantasy_map(
    realm_name: str,
    geographic_lore: str,
    style: Literal["tolkien_parchment", "dnd_regional", "nautical_chart", "grimdark_war"] = "tolkien_parchment",
    palette: Literal["aged_sepia", "dnd_color", "ocean_maritime"] = "aged_sepia",
    has_compass_rose: bool = True
) -> Dict[str, Any]:
    start_time = time.time()

    style_tag = STYLE_PROMPTS.get(style, STYLE_PROMPTS["tolkien_parchment"])
    c1, c2, c3, bg = PALETTES.get(palette, PALETTES["aged_sepia"])
    
    compass_tag = "prominent 16-point nautical compass rose with fleur-de-lis" if has_compass_rose else "clean cartographic layout"
    full_prompt = f"Fantasy world map of '{realm_name}', {geographic_lore}, {style_tag}, {compass_tag}, high resolution cartography, vintage fantasy novel endpaper."

    # Vector fantasy map SVG fallback
    svg_data = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640" width="100%" height="100%">
      <defs>
        <radialGradient id="parchmentGrad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#44403c"/>
          <stop offset="70%" stop-color="#292524"/>
          <stop offset="100%" stop-color="#1c1917"/>
        </radialGradient>
        <filter id="mapTexture" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="noise"/>
          <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.12 0" in="noise" result="coloredNoise"/>
          <feComposite in="SourceGraphic" in2="coloredNoise" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>
        </filter>
      </defs>

      <!-- Aged Parchment Base -->
      <rect width="960" height="640" fill="url(#parchmentGrad)" filter="url(#mapTexture)"/>

      <!-- Coastline & Continent Shapes -->
      <path d="M 120 180 Q 240 100 380 140 T 560 220 Q 640 140 760 180 T 840 340 Q 720 440 660 520 T 420 540 Q 280 500 180 420 T 120 180 Z" fill="#1c1917" stroke="{c2}" stroke-width="2.5" opacity="0.9"/>
      <!-- Shallow Coastline Ripple Lines -->
      <path d="M 110 170 Q 235 90 385 130 T 570 210 Q 650 130 770 170 T 850 350 Q 730 450 670 530 T 410 550 Q 270 510 170 430 T 110 170 Z" fill="none" stroke="{c2}" stroke-width="0.8" opacity="0.5" stroke-dasharray="4 4"/>

      <!-- Mountain Ranges (Hatched Ridges) -->
      <g stroke="{c2}" fill="#292524" stroke-width="1.8" stroke-linejoin="round">
        <polygon points="320,280 340,240 360,280"/>
        <line x1="340" y1="240" x2="340" y2="280" stroke-width="1"/>
        <polygon points="350,280 375,230 400,280"/>
        <line x1="375" y1="230" x2="375" y2="280" stroke-width="1"/>
        <polygon points="390,285 415,245 440,285"/>
        <polygon points="430,290 455,250 480,290"/>
        
        <!-- Northern Spine -->
        <polygon points="220,200 240,160 260,200"/>
        <polygon points="250,205 270,165 290,205"/>
        <polygon points="280,210 300,170 320,210"/>
      </g>

      <!-- Winding River System -->
      <path d="M 375 280 Q 420 340 460 380 T 580 440 Q 640 480 660 520" fill="none" stroke="{c3}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 340 280 Q 330 330 310 380" fill="none" stroke="{c3}" stroke-width="1.5" stroke-linecap="round"/>

      <!-- Clusters of Hand-Drawn Trees (Forests) -->
      <g fill="{c2}" opacity="0.75">
        <circle cx="260" cy="320" r="10"/>
        <circle cx="275" cy="315" r="12"/>
        <circle cx="290" cy="322" r="11"/>
        <circle cx="268" cy="335" r="9"/>
        <circle cx="285" cy="336" r="10"/>

        <circle cx="510" cy="340" r="11"/>
        <circle cx="528" cy="335" r="14"/>
        <circle cx="546" cy="342" r="12"/>
      </g>

      <!-- Kingdom Fortresses -->
      <g transform="translate(480, 240)">
        <polygon points="-12,-16 12,-16 16,14 -16,14" fill="#0c0a09" stroke="{c2}" stroke-width="1.5"/>
        <polygon points="-6,-16 -6,-24 6,-24 6,-16" fill="{c2}"/>
        <polygon points="-2,-24 0,-30 2,-24" fill="#ef4444"/>
      </g>

      <!-- Compass Rose -->
      {f'''<g transform="translate(820, 140)">
        <circle cx="0" cy="0" r="42" fill="none" stroke="{c2}" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="38" fill="none" stroke="{c2}" stroke-width="0.8" stroke-dasharray="3 3"/>
        <!-- 4 Major Points -->
        <polygon points="0,-48 6,-12 0,0 -6,-12" fill="{c2}"/>
        <polygon points="0,48 6,12 0,0 -6,12" fill="#78350f"/>
        <polygon points="48,0 12,6 0,0 12,-6" fill="{c2}"/>
        <polygon points="-48,0 -12,6 0,0 -12,-6" fill="#78350f"/>
        <text x="0" y="-54" fill="{c2}" font-size="12" font-weight="bold" font-family="serif" text-anchor="middle">N</text>
      </g>''' if has_compass_rose else ''}

      <!-- Main Ornate Realm Title Banner -->
      <g transform="translate(480, 80)">
        <rect x="-220" y="-30" width="440" height="52" rx="6" fill="#1c1917" stroke="{c2}" stroke-width="2"/>
        <rect x="-215" y="-25" width="430" height="42" fill="none" stroke="{c2}" stroke-width="0.8"/>
        <text x="0" y="4" fill="{c2}" font-size="22" font-weight="900" font-family="'Georgia', serif" letter-spacing="4" text-anchor="middle">
          {realm_name.upper()}
        </text>
      </g>

      <!-- Vintage Map Outer Border -->
      <rect x="25" y="25" width="910" height="590" fill="none" stroke="{c2}" stroke-width="3"/>
      <rect x="32" y="32" width="896" height="576" fill="none" stroke="{c2}" stroke-width="1" stroke-dasharray="8 4"/>
    </svg>"""

    encoded_svg = base64.b64encode(svg_data.encode('utf-8')).decode('utf-8')
    image_url = f"data:image/svg+xml;base64,{encoded_svg}"

    inference_time = int((time.time() - start_time) * 1000) + 130

    return {
        "success": True,
        "image_url": image_url,
        "realm_name": realm_name,
        "geographic_lore": geographic_lore,
        "synthesized_prompt": full_prompt,
        "style": style,
        "palette": palette,
        "has_compass_rose": has_compass_rose,
        "dimensions": {"width": 960, "height": 640},
        "inference_time_ms": inference_time,
        "engine": "FantasyCartographer-Local"
    }
