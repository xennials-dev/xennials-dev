import base64

def generate_furry_art(character_name: str, species: str, primary_fur: str, expression: str, outfit: str) -> dict:
    fur_schemes = {
        "arctic_wolf": {"fur1": "#E2E8F0", "fur2": "#94A3B8", "inner_ear": "#FFCAD4", "eyes": "#00B4D8", "nose": "#1E293B"},
        "fire_fox": {"fur1": "#F97316", "fur2": "#FFF7ED", "inner_ear": "#FECDD3", "eyes": "#10B981", "nose": "#18181B"},
        "shadow_panther": {"fur1": "#1E1E2E", "fur2": "#313244", "inner_ear": "#F38BA8", "eyes": "#F9E2AF", "nose": "#11111B"},
        "cyber_protogen": {"fur1": "#0F172A", "fur2": "#334155", "inner_ear": "#00F0FF", "eyes": "#00F0FF", "nose": "#000000"},
        "golden_retriever": {"fur1": "#EAB308", "fur2": "#FEF08A", "inner_ear": "#FDE047", "eyes": "#854D0E", "nose": "#422006"}
    }
    cols = fur_schemes.get(primary_fur, fur_schemes["arctic_wolf"])

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <radialGradient id="portrait-bg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#1E1B4B"/>
          <stop offset="60%" stop-color="#0F1026"/>
          <stop offset="100%" stop-color="#050510"/>
        </radialGradient>

        <linearGradient id="fur-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="{cols['fur1']}"/>
          <stop offset="100%" stop-color="{cols['fur2']}"/>
        </linearGradient>

        <radialGradient id="eye-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="50%" stop-color="{cols['eyes']}"/>
          <stop offset="100%" stop-color="#000000"/>
        </radialGradient>

        <filter id="fur-shadow">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.4"/>
        </filter>
      </defs>

      <!-- Backdrop -->
      <rect width="600" height="600" fill="url(#portrait-bg)"/>

      <!-- Ambient Glow Halo -->
      <circle cx="300" cy="300" r="200" fill="{cols['eyes']}" opacity="0.08"/>

      <!-- Character Portrait Group -->
      <g filter="url(#fur-shadow)">
        <!-- Left Ear (Large Pointed Anthro Ear) -->
        <g transform="translate(180, 80) rotate(-15)">
          <path d="M 0 160 C 20 60 70 0 100 0 C 90 60 90 120 70 160 Z" fill="{cols['fur1']}" stroke="#0F172A" stroke-width="3"/>
          <path d="M 20 140 C 35 70 65 30 85 20 C 75 70 75 110 60 140 Z" fill="{cols['inner_ear']}"/>
          <!-- Ear Fluff Tufts -->
          <path d="M 15 130 Q 30 110 10 100 Q 35 115 25 90" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- Right Ear -->
        <g transform="translate(420, 80) rotate(15) scale(-1, 1)">
          <path d="M 0 160 C 20 60 70 0 100 0 C 90 60 90 120 70 160 Z" fill="{cols['fur1']}" stroke="#0F172A" stroke-width="3"/>
          <path d="M 20 140 C 35 70 65 30 85 20 C 75 70 75 110 60 140 Z" fill="{cols['inner_ear']}"/>
          <!-- Ear Fluff Tufts -->
          <path d="M 15 130 Q 30 110 10 100 Q 35 115 25 90" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        </g>

        <!-- Shoulders / Hoodie Collar -->
        <path d="M 120 480 C 180 430 420 430 480 480 L 520 600 L 80 600 Z" fill="#18181B" stroke="#27272A" stroke-width="3"/>
        <path d="M 240 440 L 300 520 L 360 440 Z" fill="#27272A"/>

        <!-- Neck Fluff / Mane -->
        <path d="M 210 380 Q 300 450 390 380 Q 350 430 300 460 Q 250 430 210 380 Z" fill="{cols['fur2']}"/>

        <!-- Main Head & Cheek Tufts -->
        <!-- Left Cheek Fluff -->
        <path d="M 200 240 C 130 280 150 360 220 380 Z" fill="{cols['fur1']}"/>
        <!-- Right Cheek Fluff -->
        <path d="M 400 240 C 470 280 450 360 380 380 Z" fill="{cols['fur1']}"/>

        <!-- Cranium -->
        <ellipse cx="300" cy="270" rx="115" ry="110" fill="url(#fur-grad)" stroke="#0F172A" stroke-width="3"/>

        <!-- Forehead Hair Tuft -->
        <path d="M 270 170 Q 300 130 330 165 Q 315 180 300 190 Q 285 180 270 170 Z" fill="{cols['fur2']}"/>

        <!-- Left Eye (Large expressive Anime/Furry style) -->
        <g>
          <ellipse cx="245" cy="265" rx="26" ry="32" fill="#090A0F"/>
          <ellipse cx="245" cy="265" rx="20" ry="26" fill="url(#eye-glow)"/>
          <circle cx="245" cy="265" r="10" fill="#000000"/>
          <!-- Catchlight Glints -->
          <circle cx="238" cy="255" r="7" fill="#FFFFFF"/>
          <circle cx="252" cy="275" r="3" fill="#FFFFFF"/>
        </g>

        <!-- Right Eye -->
        <g>
          <ellipse cx="355" cy="265" rx="26" ry="32" fill="#090A0F"/>
          <ellipse cx="355" cy="265" rx="20" ry="26" fill="url(#eye-glow)"/>
          <circle cx="355" cy="265" r="10" fill="#000000"/>
          <!-- Catchlight Glints -->
          <circle cx="348" cy="255" r="7" fill="#FFFFFF"/>
          <circle cx="362" cy="275" r="3" fill="#FFFFFF"/>
        </g>

        <!-- Muzzle / Snout Base -->
        <path d="M 255 295 C 255 280 345 280 345 295 C 360 350 340 375 300 375 C 260 375 240 350 255 295 Z" 
              fill="{cols['fur2']}" stroke="#0F172A" stroke-width="2"/>

        <!-- Leather Nose -->
        <path d="M 285 315 L 315 315 C 318 322 312 332 300 332 C 288 332 282 322 285 315 Z" fill="{cols['nose']}"/>
        <!-- Philtrum & Mouth -->
        <line x1="300" y1="332" x2="300" y2="345" stroke="#0F172A" stroke-width="2.5"/>
        <path d="M 280 345 Q 300 355 320 345" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Canine Fang Peeking -->
        <polygon points="280,345 286,355 288,346" fill="#FFFFFF"/>

        <!-- Cute Whisker Spots -->
        <circle cx="272" cy="336" r="2" fill="#4B5563"/>
        <circle cx="266" cy="342" r="2" fill="#4B5563"/>
        <circle cx="328" cy="336" r="2" fill="#4B5563"/>
        <circle cx="334" cy="342" r="2" fill="#4B5563"/>
      </g>

      <!-- Badge Overlay -->
      <g transform="translate(130, 535)">
        <rect width="340" height="42" rx="12" fill="#090A12" stroke="{cols['eyes']}" stroke-width="1.5"/>
        <text x="170" y="26" fill="#F3F4F6" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" letter-spacing="1">
          {character_name.upper()} • {species.upper()}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "character_name": character_name,
        "species": species,
        "primary_fur": primary_fur,
        "expression": expression,
        "outfit": outfit,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
