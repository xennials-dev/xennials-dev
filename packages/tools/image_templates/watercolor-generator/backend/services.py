import base64

def generate_watercolor(subject: str, style: str, paper_grain: str, pigment_palette: str) -> dict:
    palettes = {
        "botanical": ["#2D6A4F", "#52B788", "#74C69D", "#D8F3DC", "#E07A5F"],
        "coastal_marine": ["#0077B6", "#00B4D8", "#90E0EF", "#CAF0F8", "#E76F51"],
        "twilight_sunset": ["#7209B7", "#B5179E", "#F72585", "#4CC9F0", "#F48C06"],
        "earth_ochre": ["#9C6644", "#7F4F24", "#B08968", "#DDB892", "#606C38"]
    }
    cols = palettes.get(pigment_palette, palettes["botanical"])
    paper_bg = "#FAF8F5" if paper_grain == "cold_press" else "#F7F4EB"

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <!-- Cold Press Paper Grain Texture Filter -->
        <filter id="paper-texture">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" result="noise"/>
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.08 0" in="noise" result="paper"/>
          <feComposite in2="SourceGraphic" in="paper" operator="in"/>
        </filter>

        <!-- Watercolor Bleed / Edge Feathering -->
        <filter id="bleed-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="3" result="bleed-noise"/>
          <feDisplacementMap in="SourceGraphic" in2="bleed-noise" scale="12" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="3"/>
        </filter>

        <linearGradient id="wash-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{cols[0]}" stop-opacity="0.65"/>
          <stop offset="60%" stop-color="{cols[1]}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="{cols[2]}" stop-opacity="0.2"/>
        </linearGradient>

        <linearGradient id="wash-2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="{cols[3]}" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="{cols[4]}" stop-opacity="0.6"/>
        </linearGradient>
      </defs>

      <!-- Cold Press Fine Paper Base -->
      <rect width="600" height="600" fill="{paper_bg}"/>
      <rect width="600" height="600" filter="url(#paper-texture)"/>

      <!-- Deckled Paper Edge Frame -->
      <rect x="25" y="25" width="550" height="550" fill="none" stroke="#E2DCD5" stroke-width="1.5" stroke-dasharray="10 4"/>

      <!-- Primary Watercolor Washes (Fluid Bleed) -->
      <g filter="url(#bleed-filter)">
        <!-- Loose Background Sky/Wash Bloom -->
        <path d="M 60 140 C 140 60 300 40 450 110 C 540 160 520 300 440 370 C 350 430 180 460 90 380 C 20 320 10 200 60 140 Z" 
              fill="url(#wash-1)"/>

        <!-- Secondary Intersecting Pigment Bleed -->
        <path d="M 160 220 C 240 180 400 190 470 270 C 510 330 460 440 370 470 C 280 490 150 460 120 370 C 100 290 120 250 160 220 Z" 
              fill="url(#wash-2)"/>

        <!-- Subject Form (Organic Mountain / Botanical Petal Shapes) -->
        <path d="M 150 430 C 200 320 260 210 320 250 C 380 290 420 220 460 430 Z" 
              fill="{cols[0]}" fill-opacity="0.75"/>

        <path d="M 120 460 C 220 360 330 330 480 460 Z" 
              fill="{cols[1]}" fill-opacity="0.65"/>
      </g>

      <!-- Hand-painted Pigment Splatters -->
      <g fill="{cols[4]}" opacity="0.6">
        <circle cx="120" cy="110" r="3"/>
        <circle cx="140" cy="95" r="1.5"/>
        <circle cx="480" cy="160" r="2.5"/>
        <circle cx="505" cy="180" r="4"/>
        <circle cx="430" cy="110" r="2"/>
        <circle cx="210" cy="490" r="2.5"/>
        <circle cx="390" cy="510" r="3"/>
      </g>

      <g fill="{cols[0]}" opacity="0.5">
        <circle cx="80" cy="270" r="2"/>
        <circle cx="520" cy="360" r="3"/>
        <circle cx="470" cy="400" r="1.5"/>
      </g>

      <!-- Signature Stamp / Watermark -->
      <g transform="translate(420, 520)">
        <rect width="130" height="34" rx="6" fill="#FFFFFF" fill-opacity="0.85" stroke="#D1C7BD" stroke-width="1"/>
        <text x="65" y="21" fill="#6B5B4D" font-family="'Georgia', serif" font-size="11" font-style="italic" text-anchor="middle">
          {subject[:16]}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "subject": subject,
        "style": style,
        "paper_grain": paper_grain,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
