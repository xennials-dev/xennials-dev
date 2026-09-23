import base64

def generate_blacklight_art(subject: str, theme: str, uv_intensity: int, neon_palette: str) -> dict:
    palettes = {
        "electric_rave": {"neon1": "#00FF66", "neon2": "#FF007F", "neon3": "#00E5FF", "glow": "#3D0066"},
        "cyber_uv": {"neon1": "#FF00FF", "neon2": "#7B00FF", "neon3": "#00F0FF", "glow": "#1B0033"},
        "bioluminescent": {"neon1": "#00FFCC", "neon2": "#39FF14", "neon3": "#04D9FF", "glow": "#001A24"},
        "solar_flare": {"neon1": "#FF3131", "neon2": "#FF5E00", "neon3": "#FFFF00", "glow": "#3A0007"}
    }
    cols = palettes.get(neon_palette, palettes["electric_rave"])
    blur_std = max(4, int(uv_intensity * 0.15))

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <!-- Deep UV Black Velvet Gradient -->
        <radialGradient id="uv-backdrop" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="{cols['glow']}"/>
          <stop offset="60%" stop-color="#07020F"/>
          <stop offset="100%" stop-color="#020005"/>
        </radialGradient>

        <!-- Intense UV Glow Filter -->
        <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="{blur_std}" result="blur1"/>
          <feGaussianBlur in="SourceGraphic" stdDeviation="{blur_std * 2}" result="blur2"/>
          <feMerge>
            <feMergeNode in="blur2"/>
            <feMergeNode in="blur1"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <!-- Secondary Aura Filter -->
        <filter id="outer-aura" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="{blur_std * 3}"/>
        </filter>
      </defs>

      <!-- Deep UV Backing -->
      <rect width="600" height="600" fill="url(#uv-backdrop)"/>

      <!-- Ambient Fluorescent Dust Particles -->
      <g opacity="0.7">
        <circle cx="90" cy="140" r="3" fill="{cols['neon1']}" filter="url(#neon-glow)"/>
        <circle cx="180" cy="80" r="2.5" fill="{cols['neon2']}" filter="url(#neon-glow)"/>
        <circle cx="510" cy="190" r="3.5" fill="{cols['neon3']}" filter="url(#neon-glow)"/>
        <circle cx="450" cy="440" r="2" fill="{cols['neon1']}" filter="url(#neon-glow)"/>
        <circle cx="110" cy="470" r="3" fill="{cols['neon2']}" filter="url(#neon-glow)"/>
      </g>

      <!-- Background Ambient Aura -->
      <g filter="url(#outer-aura)" opacity="0.5">
        <circle cx="300" cy="290" r="140" fill="{cols['neon2']}"/>
      </g>

      <!-- Main Neon Illustration Structure -->
      <g filter="url(#neon-glow)" stroke-linecap="round" stroke-linejoin="round">
        <!-- Psychedelic Mandala / Aura Rings -->
        <circle cx="300" cy="290" r="160" fill="none" stroke="{cols['neon3']}" stroke-width="2.5" stroke-dasharray="8 12"/>
        <circle cx="300" cy="290" r="120" fill="none" stroke="{cols['neon1']}" stroke-width="3"/>
        <circle cx="300" cy="290" r="80" fill="none" stroke="{cols['neon2']}" stroke-width="2"/>

        <!-- Radiant Sacred Geometric / Bioluminescent Petals -->
        <path d="M 300 130 C 340 210 340 370 300 450 C 260 370 260 210 300 130 Z" 
              fill="none" stroke="{cols['neon1']}" stroke-width="4"/>
        <path d="M 140 290 C 220 330 380 330 460 290 C 380 250 220 250 140 290 Z" 
              fill="none" stroke="{cols['neon2']}" stroke-width="4"/>
        <path d="M 190 180 C 270 250 330 330 410 400 C 330 370 230 270 190 180 Z" 
              fill="none" stroke="{cols['neon3']}" stroke-width="3"/>
        <path d="M 410 180 C 330 250 270 330 190 400 C 270 370 370 270 410 180 Z" 
              fill="none" stroke="{cols['neon1']}" stroke-width="3"/>

        <!-- Core Energy Nucleus -->
        <circle cx="300" cy="290" r="35" fill="{cols['neon2']}" opacity="0.8"/>
        <circle cx="300" cy="290" r="20" fill="#FFFFFF"/>
      </g>

      <!-- Foreground Luminescent Crest -->
      <g filter="url(#neon-glow)">
        <polygon points="300,210 320,270 380,290 320,310 300,370 280,310 220,290 280,270" 
                 fill="{cols['neon3']}" opacity="0.9"/>
      </g>

      <!-- Blacklight Tag Plaque -->
      <g transform="translate(140, 520)">
        <rect width="320" height="46" rx="14" fill="#0A0314" stroke="{cols['neon2']}" stroke-width="1.5" filter="url(#neon-glow)"/>
        <text x="160" y="28" fill="{cols['neon1']}" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" letter-spacing="2">
          UV REACTIVE: {subject.upper()[:22]}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "subject": subject,
        "theme": theme,
        "uv_intensity": uv_intensity,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
