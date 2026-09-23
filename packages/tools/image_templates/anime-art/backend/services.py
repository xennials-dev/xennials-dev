import base64

def generate_anime_art(prompt: str, era: str, character_type: str, lighting_vfx: str) -> dict:
    era_palettes = {
        "shonen": {"hair": "#FF9F1C", "eyes": "#2EC4B6", "skin": "#FFE0BD", "shadow": "#E5B991", "bg1": "#0F172A", "bg2": "#1E293B"},
        "retro_90s": {"hair": "#9D4EDD", "eyes": "#E0AAFF", "skin": "#FFDFBA", "shadow": "#D19B82", "bg1": "#120B24", "bg2": "#28174E"},
        "shinkai_cinematic": {"hair": "#1D3557", "eyes": "#457B9D", "skin": "#FEEAE1", "shadow": "#ECC4B2", "bg1": "#0D1B2A", "bg2": "#415A77"},
        "cyber_mecha": {"hair": "#00F0FF", "eyes": "#FF0055", "skin": "#EAE4E9", "shadow": "#B8BEDD", "bg1": "#050811", "bg2": "#0C1322"}
    }
    cols = era_palettes.get(era, era_palettes["shonen"])

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <!-- Cinematic Background Gradient -->
        <linearGradient id="anime-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="{cols['bg1']}"/>
          <stop offset="60%" stop-color="{cols['bg2']}"/>
          <stop offset="100%" stop-color="#020408"/>
        </linearGradient>

        <!-- Eye Iris Gradient -->
        <linearGradient id="iris-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0D1B2A"/>
          <stop offset="60%" stop-color="{cols['eyes']}"/>
          <stop offset="100%" stop-color="#E0F7FA"/>
        </linearGradient>

        <!-- Shading Gradient for Hair -->
        <linearGradient id="hair-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{cols['hair']}"/>
          <stop offset="100%" stop-color="#4A0E4E"/>
        </linearGradient>

        <!-- Soft Lens Flare Filter -->
        <filter id="anime-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Scenic Atmosphere -->
      <rect width="600" height="600" fill="url(#anime-sky)"/>

      <!-- Distant Stars / Petals / Particles -->
      <g opacity="0.6">
        <circle cx="80" cy="90" r="1.5" fill="#FFFFFF"/>
        <circle cx="210" cy="60" r="2" fill="#FFFFFF"/>
        <circle cx="480" cy="110" r="2" fill="#FFFFFF"/>
        <circle cx="530" cy="70" r="1.5" fill="#FFFFFF"/>
        <circle cx="150" cy="160" r="2.5" fill="{cols['eyes']}"/>
        <circle cx="420" cy="200" r="2" fill="{cols['hair']}"/>
      </g>

      <!-- Atmospheric Horizon / Clouds Glow -->
      <path d="M 0 350 Q 180 320 300 340 Q 420 360 600 330 L 600 600 L 0 600 Z" fill="#060913" opacity="0.8"/>

      <!-- Anime Character Group -->
      <g transform="translate(100, 70)">
        <!-- Neck and Collarbones -->
        <path d="M 175 320 L 175 390 L 225 390 L 225 320 Z" fill="{cols['shadow']}"/>
        <path d="M 185 330 L 185 390 L 215 390 L 215 330 Z" fill="{cols['skin']}"/>

        <!-- Face / Jawline (Tapered Anime Jaw) -->
        <path d="M 120 200 C 120 280 180 340 200 345 C 220 340 280 280 280 200 C 280 140 120 140 120 200 Z" 
              fill="{cols['skin']}" stroke="#2B1911" stroke-width="2.5"/>

        <!-- Chin Shadow Layer -->
        <path d="M 170 320 Q 200 345 230 320 Q 200 335 170 320 Z" fill="{cols['shadow']}"/>

        <!-- Left Eye (Large expressive Anime Eye) -->
        <g>
          <!-- Eye White -->
          <path d="M 140 215 Q 165 200 185 220 Q 165 235 140 215 Z" fill="#FFFFFF"/>
          <!-- Iris -->
          <ellipse cx="163" cy="217" rx="13" ry="16" fill="url(#iris-grad)"/>
          <circle cx="163" cy="217" r="6" fill="#0B132B"/>
          <!-- Catchlight Sparkles -->
          <circle cx="158" cy="211" r="4.5" fill="#FFFFFF"/>
          <circle cx="169" cy="223" r="2" fill="#FFFFFF"/>
          <!-- Top Eyelash / Liner -->
          <path d="M 136 213 Q 165 194 189 217" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>
        </g>

        <!-- Right Eye -->
        <g>
          <!-- Eye White -->
          <path d="M 215 220 Q 235 200 260 215 Q 235 235 215 220 Z" fill="#FFFFFF"/>
          <!-- Iris -->
          <ellipse cx="237" cy="217" rx="13" ry="16" fill="url(#iris-grad)"/>
          <circle cx="237" cy="217" r="6" fill="#0B132B"/>
          <!-- Catchlight Sparkles -->
          <circle cx="232" cy="211" r="4.5" fill="#FFFFFF"/>
          <circle cx="243" cy="223" r="2" fill="#FFFFFF"/>
          <!-- Top Eyelash / Liner -->
          <path d="M 211 217 Q 235 194 264 213" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>
        </g>

        <!-- Dainty Anime Nose -->
        <path d="M 200 248 L 198 255 L 202 255" fill="none" stroke="#5C3D2E" stroke-width="2"/>

        <!-- Mouth -->
        <path d="M 188 280 Q 200 286 212 280" fill="none" stroke="#5C3D2E" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Blush Marks -->
        <ellipse cx="145" cy="245" rx="14" ry="6" fill="#FF4D6D" opacity="0.35"/>
        <ellipse cx="255" cy="245" rx="14" ry="6" fill="#FF4D6D" opacity="0.35"/>

        <!-- Volumetric Dynamic Spiky/Layered Anime Hair -->
        <g stroke="#1F162B" stroke-width="2.5" stroke-linejoin="round">
          <!-- Back hair volume -->
          <path d="M 100 180 Q 80 270 120 360 L 130 330 Q 95 240 125 180 Z" fill="{cols['hair']}"/>
          <path d="M 300 180 Q 320 270 280 360 L 270 330 Q 305 240 275 180 Z" fill="{cols['hair']}"/>

          <!-- Front Bangs -->
          <path d="M 110 160 Q 140 100 200 95 Q 260 100 290 160 Q 260 170 240 195 Q 230 150 200 175 Q 180 145 160 200 Q 140 165 110 160 Z" 
                fill="url(#hair-grad)"/>

          <!-- Strand Locks -->
          <path d="M 140 150 L 155 220 L 165 170" fill="{cols['hair']}"/>
          <path d="M 245 150 L 235 220 L 225 170" fill="{cols['hair']}"/>
          <path d="M 190 130 L 200 205 L 210 145" fill="{cols['hair']}"/>
        </g>

        <!-- Hair Gloss / Sheen Highlight Band -->
        <path d="M 135 140 Q 200 125 265 140" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.55" stroke-dasharray="16 8"/>
      </g>

      <!-- Cinematic VFX Lens Flares & Ambient Bloom -->
      <g filter="url(#anime-glow)">
        <circle cx="120" cy="180" r="12" fill="{cols['eyes']}" opacity="0.4"/>
        <line x1="100" y1="180" x2="140" y2="180" stroke="{cols['eyes']}" stroke-width="2" opacity="0.7"/>
        <line x1="120" y1="160" x2="120" y2="200" stroke="{cols['eyes']}" stroke-width="2" opacity="0.7"/>
      </g>

      <!-- Anime Studio Meta Frame -->
      <g transform="translate(130, 525)">
        <rect width="340" height="44" rx="12" fill="#0D111D" stroke="#252F48" stroke-width="1.5"/>
        <text x="170" y="27" fill="#CBD5E1" font-family="system-ui, sans-serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1.5">
          ANIME STUDIO: {prompt.upper()[:24]}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "prompt": prompt,
        "era": era,
        "character_type": character_type,
        "lighting_vfx": lighting_vfx,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
