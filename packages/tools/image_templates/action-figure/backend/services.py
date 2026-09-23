import base64

def generate_action_figure(character_name: str, packaging_style: str, toy_scale: str, accessory: str) -> dict:
    styles = {
        "retro_80s": {"card_bg": "#1C1427", "banner": "#D90429", "accent": "#FFB703", "font": "'Impact', sans-serif"},
        "mecha_japan": {"card_bg": "#0D1B2A", "banner": "#0077B6", "accent": "#00F0FF", "font": "'Arial Black', sans-serif"},
        "modern_black": {"card_bg": "#111111", "banner": "#222222", "accent": "#EF233C", "font": "'Trebuchet MS', sans-serif"},
        "cyber_neon": {"card_bg": "#0A051B", "banner": "#7B2CBF", "accent": "#39FF14", "font": "'Courier New', monospace"}
    }
    theme = styles.get(packaging_style, styles["retro_80s"])

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 700" width="100%" height="100%">
      <defs>
        <!-- Blister Bubble Drop Shadow -->
        <filter id="bubble-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.6"/>
        </filter>

        <!-- Blister Bubble Plastic Specular Highlight -->
        <linearGradient id="plastic-glare" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5"/>
          <stop offset="25%" stop-color="#FFFFFF" stop-opacity="0.1"/>
          <stop offset="85%" stop-color="#000000" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.25"/>
        </linearGradient>

        <!-- Cardboard Edge Texture -->
        <linearGradient id="card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{theme['card_bg']}"/>
          <stop offset="100%" stop-color="#05060A"/>
        </linearGradient>
      </defs>

      <!-- Cardboard Backing Card -->
      <rect x="20" y="20" width="460" height="660" rx="16" fill="url(#card-grad)" stroke="#374151" stroke-width="2"/>

      <!-- Top Peg Punch Hole for Store Display -->
      <g transform="translate(250, 50)">
        <path d="M -25 -6 L 25 -6 A 6 6 0 0 1 25 6 L 8 6 A 8 8 0 0 0 -8 6 L -25 6 A 6 6 0 0 1 -25 -6 Z" fill="#0A0B10" stroke="#4B5563" stroke-width="1.5"/>
      </g>

      <!-- Card Header Banner & Logo -->
      <rect x="20" y="80" width="460" height="90" fill="{theme['banner']}"/>
      <polygon points="20,170 480,170 480,185 20,175" fill="{theme['accent']}" opacity="0.8"/>
      
      <text x="250" y="130" fill="#FFFFFF" font-family={theme['font']} font-size="28" font-weight="900" text-anchor="middle" letter-spacing="3">
        GALACTIC DEFENDERS
      </text>
      <text x="250" y="155" fill="{theme['accent']}" font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="4">
        {toy_scale.upper()} COLLECTIBLE ACTION FIGURE
      </text>

      <!-- Ages 4+ Warning Badge -->
      <g transform="translate(430, 42)">
        <rect width="36" height="20" rx="4" fill="#000000" stroke="#4B5563" stroke-width="1"/>
        <text x="18" y="14" fill="#E2E8F0" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">AGES 4+</text>
      </g>

      <!-- Vacuum-Formed Clear Plastic Blister Bubble -->
      <g filter="url(#bubble-shadow)">
        <!-- Outer Bubble Flange Sealed to Card -->
        <rect x="70" y="210" width="360" height="420" rx="18" fill="none" stroke="#64748B" stroke-width="3" opacity="0.5"/>
        <!-- Clear Chamber -->
        <rect x="80" y="220" width="340" height="400" rx="14" fill="#1E293B" fill-opacity="0.25" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.4"/>
      </g>

      <!-- Figure Inside Bubble (Articulated Molded Toy) -->
      <g transform="translate(190, 260)">
        <!-- Shadow inside blister -->
        <ellipse cx="60" cy="310" rx="55" ry="12" fill="#000000" opacity="0.5"/>

        <!-- Legs & Armor Boots -->
        <rect x="35" y="190" width="20" height="110" rx="6" fill="#1E2430" stroke="#0F172A" stroke-width="2"/>
        <rect x="65" y="190" width="20" height="110" rx="6" fill="#1E2430" stroke="#0F172A" stroke-width="2"/>
        <!-- Knee Joint Pins -->
        <circle cx="45" cy="235" r="4" fill="#64748B"/>
        <circle cx="75" cy="235" r="4" fill="#64748B"/>

        <!-- Torso & Chestplate -->
        <path d="M 25 80 L 95 80 L 85 190 L 35 190 Z" fill="{theme['accent']}" stroke="#0F172A" stroke-width="3"/>
        <circle cx="60" cy="120" r="16" fill="#0F172A"/>
        <polygon points="60,110 70,128 50,128" fill="#00F5D4"/>

        <!-- Arms with Swivel Shoulders -->
        <rect x="5" y="85" width="18" height="95" rx="6" fill="#1E2430" stroke="#0F172A" stroke-width="2"/>
        <rect x="97" y="85" width="18" height="95" rx="6" fill="#1E2430" stroke="#0F172A" stroke-width="2"/>
        <!-- Shoulder Pads -->
        <circle cx="14" cy="90" r="12" fill="{theme['banner']}"/>
        <circle cx="106" cy="90" r="12" fill="{theme['banner']}"/>

        <!-- Helmet / Head Sculpt -->
        <circle cx="60" cy="45" r="24" fill="{theme['banner']}" stroke="#0F172A" stroke-width="2"/>
        <!-- Glowing Visor -->
        <rect x="44" y="40" width="32" height="10" rx="4" fill="#00F5D4"/>
      </g>

      <!-- Accessory Tray (Blister Compartment) -->
      <g transform="translate(100, 320)">
        <rect width="65" height="140" rx="8" fill="#000000" fill-opacity="0.3" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.3"/>
        <text x="32" y="20" fill="#94A3B8" font-family="sans-serif" font-size="8" font-weight="bold" text-anchor="middle">WEAPON</text>
        <!-- Molded Blaster/Sword in Tray -->
        <polygon points="32,35 40,80 36,120 28,120 24,80" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
        <circle cx="32" cy="70" r="6" fill="{theme['accent']}"/>
      </g>

      <!-- Plastic Glare Reflections Across Blister -->
      <rect x="80" y="220" width="340" height="400" rx="14" fill="url(#plastic-glare)" pointer-events="none"/>

      <!-- Character Name Banner at Bottom -->
      <g transform="translate(60, 615)">
        <rect width="380" height="46" rx="10" fill="#0D111A" stroke="{theme['accent']}" stroke-width="2"/>
        <text x="190" y="30" fill="#FFFFFF" font-family={theme['font']} font-size="18" font-weight="900" text-anchor="middle" letter-spacing="2">
          {character_name.upper()[:22]}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "character_name": character_name,
        "packaging_style": packaging_style,
        "toy_scale": toy_scale,
        "accessory": accessory,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
