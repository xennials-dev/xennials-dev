import base64

def generate_glass_art(subject: str, window_type: str, lead_thickness: str, palette: str) -> dict:
    palettes = {
        "cathedral_jewel": ["#C1121F", "#003049", "#FDF0D5", "#669BBC", "#780000", "#F4A261"],
        "art_nouveau": ["#2A9D8F", "#E76F51", "#F4A261", "#E9C46A", "#264653", "#8AB17D"],
        "emerald_forest": ["#2D6A4F", "#40916C", "#52B788", "#74C69D", "#D8F3DC", "#B7E4C7"],
        "celestial_sapphire": ["#03045E", "#023E8A", "#0077B6", "#0096C7", "#00B4D8", "#90E0EF"]
    }
    cols = palettes.get(palette, palettes["cathedral_jewel"])
    lead_w = "5" if lead_thickness == "heavy" else "3.5" if lead_thickness == "medium" else "2"

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <!-- Backlit Sun Rays Gradient -->
        <radialGradient id="sun-backlight" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#FFFBEB" stop-opacity="0.9"/>
          <stop offset="50%" stop-color="#FDE68A" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
        </radialGradient>

        <!-- Glass Translucency Shine -->
        <linearGradient id="glass-glare" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.4"/>
          <stop offset="30%" stop-color="#FFFFFF" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.2"/>
        </linearGradient>

        <!-- Lead Came Shadow -->
        <filter id="lead-shadow">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
      </defs>

      <!-- Gothic Stone Window Frame -->
      <rect width="600" height="600" fill="#0A0C13"/>
      <path d="M 50 300 C 50 140 160 50 300 50 C 440 50 550 140 550 300 L 550 550 L 50 550 Z" 
            fill="#141926" stroke="#252D42" stroke-width="8"/>

      <!-- Backlight Illumination -->
      <path d="M 65 300 C 65 155 170 65 300 65 C 430 65 535 155 535 300 L 535 535 L 65 535 Z" 
            fill="url(#sun-backlight)"/>

      <!-- Stained Glass Segments Group -->
      <g stroke="#121318" stroke-width="{lead_w}" stroke-linejoin="round" stroke-linecap="round" filter="url(#lead-shadow)">
        <!-- Outer Rosette Ring Panes -->
        <polygon points="300,100 340,150 300,170 260,150" fill="{cols[0]}"/>
        <polygon points="340,150 390,170 360,210 320,190" fill="{cols[1]}"/>
        <polygon points="390,170 420,230 370,250 350,210" fill="{cols[2]}"/>
        <polygon points="420,230 430,290 370,290 370,250" fill="{cols[3]}"/>
        <polygon points="420,350 430,290 370,290 370,330" fill="{cols[4]}"/>
        <polygon points="390,410 420,350 370,330 350,370" fill="{cols[5]}"/>
        <polygon points="340,430 390,410 360,370 320,390" fill="{cols[0]}"/>
        <polygon points="300,440 340,430 320,390 280,390" fill="{cols[1]}"/>

        <!-- Symmetrical Left Panes -->
        <polygon points="260,150 210,170 240,210 280,190" fill="{cols[1]}"/>
        <polygon points="210,170 180,230 230,250 250,210" fill="{cols[2]}"/>
        <polygon points="180,230 170,290 230,290 230,250" fill="{cols[3]}"/>
        <polygon points="180,350 170,290 230,290 230,330" fill="{cols[4]}"/>
        <polygon points="210,410 180,350 230,330 250,370" fill="{cols[5]}"/>
        <polygon points="260,430 210,410 240,370 280,390" fill="{cols[0]}"/>

        <!-- Central Rosette Petals -->
        <circle cx="300" cy="290" r="85" fill="{cols[3]}" fill-opacity="0.85"/>
        <circle cx="300" cy="290" r="50" fill="{cols[0]}"/>
        <circle cx="300" cy="290" r="24" fill="{cols[2]}"/>

        <!-- Lower Gothic Lancets Panes -->
        <path d="M 120 440 L 120 530 L 220 530 L 220 440 Q 170 410 120 440 Z" fill="{cols[4]}"/>
        <path d="M 235 440 L 235 530 L 365 530 L 365 440 Q 300 400 235 440 Z" fill="{cols[1]}"/>
        <path d="M 380 440 L 380 530 L 480 530 L 480 440 Q 430 410 380 440 Z" fill="{cols[5]}"/>
      </g>

      <!-- Glass Translucent Sheen Overlay -->
      <path d="M 65 300 C 65 155 170 65 300 65 C 430 65 535 155 535 300 L 535 535 L 65 535 Z" 
            fill="url(#glass-glare)" pointer-events="none"/>

      <!-- Info Ribbon -->
      <g transform="translate(150, 545)">
        <rect width="300" height="38" rx="10" fill="#0A0D15" stroke="#252D42" stroke-width="1.5"/>
        <text x="150" y="24" fill="#CBD5E1" font-family="'Cinzel', serif" font-size="12" font-weight="700" text-anchor="middle" letter-spacing="2">
          ROSETTE: {subject.upper()[:22]}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "subject": subject,
        "window_type": window_type,
        "lead_thickness": lead_thickness,
        "palette": palette,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
