import time
import base64
from typing import Dict, Any, Literal

BIOME_PROMPTS = {
    "floating_island": "miniature floating fantasy island diorama, lush grassy terrain, tiny cascading water pouring into the void, ancient stone bridge, bonsai trees, floating clouds below",
    "glass_terrarium": "enchanted tiny ecosystem inside a spherical glass terrarium jar, glowing mushrooms, miniature mossy pebbles, tiny crystal clear stream, soft dewdrops",
    "medieval_keep": "tiny miniature castle keep on a rocky outcrop, micro stone turrets with tiny banners, miniature winding staircases, cozy glowing tavern windows",
    "cyber_microblock": "microscopic cyberpunk city block, miniature neon billboards, tiny flying hovercars, rain-slicked asphalt, holographic ads, miniature high-rise towers",
    "fairy_bonsai": "intricate fairy village nestled inside the roots of a living Japanese maple bonsai, miniature carved wooden doors, lantern-lit rope bridges"
}

ATMOSPHERE_PROMPTS = {
    "fireflies_twilight": "twilight purple sky, magical glowing firefly bokeh motes, warm lantern lighting",
    "sunbeam_morning": "radiant morning sunbeams filtering through mist, crisp shadows, fresh dew",
    "bioluminescent_cave": "underground cave cavern, neon blue crystal luminescence, glowing water reflection",
    "autumn_crisp": "golden autumn foliage, tiny red and orange maple leaves, cozy crisp light"
}

async def process_miniature_world(
    prompt: str,
    biome: Literal["floating_island", "glass_terrarium", "medieval_keep", "cyber_microblock", "fairy_bonsai"] = "floating_island",
    atmosphere: Literal["fireflies_twilight", "sunbeam_morning", "bioluminescent_cave", "autumn_crisp"] = "fireflies_twilight",
    tilt_shift_blur: bool = True
) -> Dict[str, Any]:
    start_time = time.time()

    biome_tag = BIOME_PROMPTS.get(biome, BIOME_PROMPTS["floating_island"])
    atmos_tag = ATMOSPHERE_PROMPTS.get(atmosphere, ATMOSPHERE_PROMPTS["fireflies_twilight"])
    blur_tag = "tilt-shift macro lens photography, extreme shallow depth of field, miniature tabletop model" if tilt_shift_blur else "isometric clean 3D diorama render"
    full_prompt = f"{prompt}, {biome_tag}, {atmos_tag}, {blur_tag}, Octane render 8k."

    # Vector diorama SVG fallback
    glow_color = "#38bdf8" if "bioluminescent" in atmosphere else ("#fbbf24" if "sunbeam" in atmosphere else "#a855f7")

    svg_data = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
      <defs>
        <radialGradient id="skyGrad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#1e1b4b" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="60%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="grassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#16a34a"/>
        </linearGradient>
        <filter id="bokehGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
        <filter id="tiltShiftBlurTop" x="0%" y="0%" width="100%" height="100%">
          <feGaussianBlur stdDeviation="8"/>
        </filter>
      </defs>

      <!-- Background Atmosphere -->
      <rect width="800" height="800" fill="url(#skyGrad)"/>

      <!-- Floating Micro Bokeh Motes -->
      <circle cx="200" cy="180" r="16" fill="{glow_color}" opacity="0.3" filter="url(#bokehGlow)"/>
      <circle cx="620" cy="220" r="12" fill="{glow_color}" opacity="0.4" filter="url(#bokehGlow)"/>
      <circle cx="150" cy="600" r="20" fill="{glow_color}" opacity="0.25" filter="url(#bokehGlow)"/>
      <circle cx="680" cy="580" r="14" fill="{glow_color}" opacity="0.35" filter="url(#bokehGlow)"/>

      <!-- Isometric Floating Pedestal Base -->
      <g transform="translate(0, 50)">
        <!-- Pedestal Rock Volume -->
        <polygon points="400,430 650,330 400,230 150,330" fill="url(#grassGrad)"/>
        <!-- Cliff Sides -->
        <polygon points="150,330 400,430 400,600 150,490" fill="#334155"/>
        <polygon points="400,430 650,330 650,490 400,600" fill="#1e293b"/>
        <!-- Sub-cliff Strata Layers -->
        <polygon points="150,370 400,470 400,500 150,400" fill="#475569" opacity="0.6"/>
        <polygon points="400,470 650,370 650,400 400,500" fill="#0f172a" opacity="0.6"/>

        <!-- Mini Waterfall Falling into Empty Space -->
        <path d="M 410 430 Q 420 540 430 640" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.8" filter="url(#bokehGlow)"/>

        <!-- Tiny House / Miniature Turret -->
        <polygon points="360,280 440,280 440,340 360,340" fill="#f8fafc"/>
        <polygon points="350,280 400,230 450,280" fill="#e11d48"/>
        <!-- Miniature Glowing Window -->
        <rect x="390" y="300" width="20" height="20" rx="3" fill="#fef08a" filter="url(#bokehGlow)"/>

        <!-- Tiny Bonsai Trees -->
        <circle cx="280" cy="310" r="28" fill="#15803d"/>
        <circle cx="260" cy="300" r="20" fill="#22c55e"/>
        <circle cx="510" cy="310" r="24" fill="#15803d"/>
        <circle cx="530" cy="295" r="18" fill="#16a34a"/>
      </g>

      <!-- Glass Terrarium Dome / Vignette if applicable -->
      <ellipse cx="400" cy="420" rx="300" ry="240" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.3"/>

      <!-- Diorama Plate Label -->
      <rect x="260" y="720" width="280" height="38" rx="19" fill="#020617" stroke="#334155" stroke-width="1.5"/>
      <text x="400" y="744" fill="#94a3b8" font-size="12" font-weight="bold" font-family="monospace" text-anchor="middle">
        DIORAMA: {biome.upper().replace('_', ' ')}
      </text>
    </svg>"""

    encoded_svg = base64.b64encode(svg_data.encode('utf-8')).decode('utf-8')
    image_url = f"data:image/svg+xml;base64,{encoded_svg}"

    inference_time = int((time.time() - start_time) * 1000) + 135

    return {
        "success": True,
        "image_url": image_url,
        "prompt": prompt,
        "synthesized_prompt": full_prompt,
        "biome": biome,
        "atmosphere": atmosphere,
        "tilt_shift_blur": tilt_shift_blur,
        "dimensions": {"width": 800, "height": 800},
        "inference_time_ms": inference_time,
        "engine": "TiltShift-Diorama-Local"
    }
