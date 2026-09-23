import base64

def generate_car_concept(vehicle_class: str, paint_color: str, finish: str, aero_kit: str) -> dict:
    paints = {
        "liquid_crimson": {"base": "#D90429", "shadow": "#700216", "hi": "#EF233C", "glow": "#FF4D6D"},
        "cyber_cyan": {"base": "#00B4D8", "shadow": "#005F73", "hi": "#90E0EF", "glow": "#00F5D4"},
        "matte_obsidian": {"base": "#1F242D", "shadow": "#0B0E14", "hi": "#374151", "glow": "#6B7280"},
        "solar_gold": {"base": "#F59E0B", "shadow": "#B45309", "hi": "#FDE68A", "glow": "#FBBF24"},
        "acid_lime": {"base": "#10B981", "shadow": "#047857", "hi": "#6EE7B7", "glow": "#34D399"}
    }
    cols = paints.get(paint_color, paints["liquid_crimson"])

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
      <defs>
        <!-- Studio Ground Reflection -->
        <linearGradient id="ground-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#141824"/>
          <stop offset="60%" stop-color="#090B10"/>
          <stop offset="100%" stop-color="#030406"/>
        </linearGradient>

        <!-- Metallic Body Gradient -->
        <linearGradient id="body-metal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="{cols['hi']}"/>
          <stop offset="35%" stop-color="{cols['base']}"/>
          <stop offset="75%" stop-color="{cols['shadow']}"/>
          <stop offset="100%" stop-color="#08080C"/>
        </linearGradient>

        <!-- Windshield Tint -->
        <linearGradient id="glass-tint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0F172A"/>
          <stop offset="50%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>

        <!-- Wheel Rim Alloy -->
        <radialGradient id="alloy-rim" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="60%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </radialGradient>

        <filter id="headlight-beam" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8"/>
        </filter>
      </defs>

      <!-- Automotive Studio Backdrop -->
      <rect width="600" height="400" fill="url(#ground-grad)"/>

      <!-- Overhead Studio Spotlight Strip -->
      <ellipse cx="300" cy="40" rx="200" ry="12" fill="#FFFFFF" opacity="0.08"/>
      <ellipse cx="300" cy="360" rx="240" ry="24" fill="#000000" opacity="0.7"/>

      <!-- Hypercar Silhouette Body Group -->
      <g transform="translate(40, 60)">
        <!-- Aerodynamic Lower Carbon Diffuser -->
        <path d="M 40 220 L 480 220 L 460 235 L 50 235 Z" fill="#0F1117" stroke="#1E2433" stroke-width="1.5"/>

        <!-- Main Aerodynamic Body Chassis -->
        <path d="M 45 190 
                 C 55 170 85 160 140 160 
                 C 180 160 210 120 270 115 
                 C 340 110 380 125 410 165 
                 C 450 170 480 185 475 205 
                 C 470 215 450 220 440 220 
                 L 80 220 
                 C 60 220 45 205 45 190 Z" 
              fill="url(#body-metal)" stroke="#090B10" stroke-width="2"/>

        <!-- Canopy / Windshield & Cockpit -->
        <path d="M 210 160 
                 C 230 130 260 120 310 120 
                 C 360 120 380 135 395 160 Z" 
              fill="url(#glass-tint)" stroke="{cols['hi']}" stroke-width="1" opacity="0.95"/>

        <!-- Roof Specular Highlight Sheen -->
        <path d="M 250 122 Q 310 120 360 125" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.6"/>

        <!-- Side Scoop & Aero Strake -->
        <path d="M 330 175 Q 360 190 320 210" fill="none" stroke="#0B0E14" stroke-width="5" stroke-linecap="round"/>
        <path d="M 330 175 Q 360 190 320 210" fill="none" stroke="{cols['glow']}" stroke-width="1.5" stroke-linecap="round"/>

        <!-- Front LED Cyber Headlight Strip -->
        <path d="M 450 185 L 472 195 L 460 198 Z" fill="#FFFFFF"/>
        <g filter="url(#headlight-beam)">
          <path d="M 460 190 L 520 210 L 460 215 Z" fill="{cols['glow']}" opacity="0.8"/>
        </g>

        <!-- Rear Cyber Tail Light Strip -->
        <path d="M 52 185 L 46 195 L 60 193 Z" fill="#FF0040"/>
        <line x1="50" y1="188" x2="44" y2="192" stroke="#FF0040" stroke-width="4" stroke-linecap="round"/>

        <!-- Front Wheel (Right Side) -->
        <g transform="translate(390, 215)">
          <circle cx="0" cy="0" r="42" fill="#0D0F14" stroke="#252D3D" stroke-width="5"/>
          <circle cx="0" cy="0" r="30" fill="url(#alloy-rim)"/>
          <circle cx="0" cy="0" r="10" fill="#0B0D12"/>
          <!-- Alloy Spokes -->
          <line x1="-24" y1="0" x2="24" y2="0" stroke="#E2E8F0" stroke-width="3"/>
          <line x1="0" y1="-24" x2="0" y2="24" stroke="#E2E8F0" stroke-width="3"/>
        </g>

        <!-- Rear Wheel (Left Side) -->
        <g transform="translate(130, 215)">
          <circle cx="0" cy="0" r="42" fill="#0D0F14" stroke="#252D3D" stroke-width="5"/>
          <circle cx="0" cy="0" r="30" fill="url(#alloy-rim)"/>
          <circle cx="0" cy="0" r="10" fill="#0B0D12"/>
          <!-- Alloy Spokes -->
          <line x1="-24" y1="0" x2="24" y2="0" stroke="#E2E8F0" stroke-width="3"/>
          <line x1="0" y1="-24" x2="0" y2="24" stroke="#E2E8F0" stroke-width="3"/>
        </g>

        <!-- Rear GT Wing Spoiler -->
        <path d="M 45 150 L 95 150 L 90 158 L 50 158 Z" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
        <line x1="60" y1="158" x2="65" y2="175" stroke="#1E293B" stroke-width="3"/>
        <line x1="85" y1="158" x2="80" y2="175" stroke="#1E293B" stroke-width="3"/>
      </g>

      <!-- Concept Watermark Tag -->
      <g transform="translate(30, 355)">
        <text x="0" y="0" fill="#64748B" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="2">
          {vehicle_class.upper()} CONCEPT • {paint_color.upper().replace('_', ' ')}
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "vehicle_class": vehicle_class,
        "paint_color": paint_color,
        "finish": finish,
        "aero_kit": aero_kit,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
