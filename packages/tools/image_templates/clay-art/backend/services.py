import base64

def generate_clay_art(character: str, clay_type: str, gloss_level: str, primary_color: str, mood: str) -> dict:
    color_map = {
        "terracotta": {"base": "#D96846", "shadow": "#8B3E25", "highlight": "#F89B7E"},
        "playdough_blue": {"base": "#3A86FF", "shadow": "#1E4CA6", "highlight": "#89B8FF"},
        "pastel_pink": {"base": "#FF8DA1", "shadow": "#B84860", "highlight": "#FFCAD4"},
        "mint_green": {"base": "#57CC99", "shadow": "#227B55", "highlight": "#9DF0C7"},
        "sunny_yellow": {"base": "#FFBE0B", "shadow": "#B38200", "highlight": "#FFE483"}
    }
    cols = color_map.get(primary_color, color_map["terracotta"])
    specular_opacity = "0.7" if gloss_level == "shiny" else "0.35" if gloss_level == "satin" else "0.15"

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <!-- Background Studio Gradient -->
        <linearGradient id="studio-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1E2330"/>
          <stop offset="60%" stop-color="#141822"/>
          <stop offset="100%" stop-color="#0B0E17"/>
        </linearGradient>

        <!-- Clay 3D Spherical Shader -->
        <radialGradient id="clay-sphere" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="{cols['highlight']}"/>
          <stop offset="50%" stop-color="{cols['base']}"/>
          <stop offset="85%" stop-color="{cols['shadow']}"/>
          <stop offset="100%" stop-color="#0A0605"/>
        </radialGradient>

        <!-- Clay Ears Shader -->
        <radialGradient id="clay-ear" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="{cols['highlight']}"/>
          <stop offset="60%" stop-color="{cols['base']}"/>
          <stop offset="100%" stop-color="{cols['shadow']}"/>
        </radialGradient>

        <!-- Pedestal Shadow -->
        <radialGradient id="table-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0.8"/>
          <stop offset="60%" stop-color="#000000" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>

        <!-- Clay Texture Noise Filter -->
        <filter id="clay-texture">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G"/>
        </filter>

        <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#000000" flood-opacity="0.5"/>
        </filter>
      </defs>

      <!-- Backdrop Studio -->
      <rect width="600" height="600" fill="url(#studio-bg)"/>

      <!-- Studio Surface Line -->
      <path d="M 0 450 Q 300 440 600 450 L 600 600 L 0 600 Z" fill="#111520"/>

      <!-- Drop Shadow on Table -->
      <ellipse cx="300" cy="460" rx="140" ry="26" fill="url(#table-shadow)"/>

      <!-- Character Group -->
      <g filter="url(#clay-texture) url(#soft-shadow)">
        <!-- Left Ear -->
        <ellipse cx="210" cy="200" rx="36" ry="46" fill="url(#clay-ear)" transform="rotate(-20 210 200)"/>
        <!-- Right Ear -->
        <ellipse cx="390" cy="200" rx="36" ry="46" fill="url(#clay-ear)" transform="rotate(20 390 200)"/>

        <!-- Main Clay Head/Body -->
        <circle cx="300" cy="310" r="125" fill="url(#clay-sphere)"/>

        <!-- Handcrafted Clay Eyes (Bead style) -->
        <circle cx="260" cy="285" r="14" fill="#1C1B1B"/>
        <circle cx="340" cy="285" r="14" fill="#1C1B1B"/>
        <!-- Catchlights -->
        <circle cx="256" cy="280" r="4.5" fill="#FFFFFF" opacity="{specular_opacity}"/>
        <circle cx="336" cy="280" r="4.5" fill="#FFFFFF" opacity="{specular_opacity}"/>

        <!-- Clay Button Nose -->
        <ellipse cx="300" cy="315" rx="16" ry="12" fill="{cols['shadow']}"/>
        <circle cx="296" cy="312" r="3" fill="#FFFFFF" opacity="0.3"/>

        <!-- Tactile Sculpted Smile -->
        <path d="M 275 345 Q 300 370 325 345" fill="none" stroke="#22110D" stroke-width="6" stroke-linecap="round"/>

        <!-- Blushing Clay Cheeks -->
        <ellipse cx="235" cy="325" rx="18" ry="10" fill="#FF5E7E" opacity="0.45"/>
        <ellipse cx="365" cy="325" rx="18" ry="10" fill="#FF5E7E" opacity="0.45"/>
      </g>

      <!-- Gloss Highlight sheen overlay -->
      <ellipse cx="260" cy="245" rx="42" ry="22" fill="#FFFFFF" opacity="{specular_opacity}" transform="rotate(-35 260 245)"/>

      <!-- Studio Tag / Info Plaque -->
      <g transform="translate(160, 525)">
        <rect width="280" height="42" rx="12" fill="#181D29" stroke="#2A3245" stroke-width="1.5"/>
        <text x="140" y="26" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="12" font-weight="600" text-anchor="middle" letter-spacing="1">
          CLAYMATION: {character.upper()[:22]}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "character": character,
        "clay_type": clay_type,
        "mood": mood,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
