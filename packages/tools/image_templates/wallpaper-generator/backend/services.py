import base64

def generate_wallpaper(theme: str, aspect_ratio: str, color_scheme: str, oled_black: bool) -> dict:
    dimensions = {
        "desktop_16_9": {"w": 800, "h": 450},
        "mobile_9_16": {"w": 450, "h": 800},
        "ultrawide_21_9": {"w": 840, "h": 360}
    }
    dim = dimensions.get(aspect_ratio, dimensions["desktop_16_9"])
    w, h = dim["w"], dim["h"]

    palettes = {
        "aurora": {"c1": "#00F5D4", "c2": "#7B2CBF", "c3": "#00BBF9", "glow": "#3C096C"},
        "sunset_fire": {"c1": "#FF5400", "c2": "#9D0208", "c3": "#FFB703", "glow": "#6A040F"},
        "cyber_neon": {"c1": "#FF007F", "c2": "#7928CA", "c3": "#00DFD8", "glow": "#1B003A"},
        "deep_emerald": {"c1": "#2EC4B6", "c2": "#014F86", "c3": "#52B788", "glow": "#012A4A"},
        "monochrome_minimal": {"c1": "#E2E8F0", "c2": "#64748B", "c3": "#94A3B8", "glow": "#1E293B"}
    }
    cols = palettes.get(color_scheme, palettes["aurora"])
    bg_color = "#000000" if oled_black else "#080A10"

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" height="100%">
      <defs>
        <!-- Fluid Ribbon Gradient -->
        <linearGradient id="ribbon-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{cols['c1']}" stop-opacity="0.9"/>
          <stop offset="50%" stop-color="{cols['c2']}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="{cols['c3']}" stop-opacity="0.2"/>
        </linearGradient>

        <linearGradient id="ribbon-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="{cols['c3']}" stop-opacity="0.8"/>
          <stop offset="60%" stop-color="{cols['c1']}" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="{cols['glow']}" stop-opacity="0.1"/>
        </linearGradient>

        <!-- Ambient Glow -->
        <filter id="ambient-bloom" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="30"/>
        </filter>

        <radialGradient id="sun-glow" cx="60%" cy="40%" r="50%">
          <stop offset="0%" stop-color="{cols['c1']}" stop-opacity="0.4"/>
          <stop offset="50%" stop-color="{cols['glow']}" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="{bg_color}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- OLED Base Background -->
      <rect width="{w}" height="{h}" fill="{bg_color}"/>

      <!-- Ambient Atmosphere Core -->
      <ellipse cx="{w * 0.6}" cy="{h * 0.45}" rx="{w * 0.45}" ry="{h * 0.4}" fill="url(#sun-glow)"/>

      <!-- Star Dust / Cosmic Field -->
      <g opacity="0.4">
        <circle cx="{w * 0.15}" cy="{h * 0.2}" r="1.5" fill="#FFFFFF"/>
        <circle cx="{w * 0.85}" cy="{h * 0.25}" r="2" fill="#FFFFFF"/>
        <circle cx="{w * 0.4}" cy="{h * 0.15}" r="1" fill="#FFFFFF"/>
        <circle cx="{w * 0.75}" cy="{h * 0.7}" r="1.5" fill="#FFFFFF"/>
        <circle cx="{w * 0.25}" cy="{h * 0.8}" r="2" fill="{cols['c1']}"/>
      </g>

      <!-- Blurred Color Aura -->
      <g filter="url(#ambient-bloom)">
        <path d="M {w * 0.1} {h * 0.6} Q {w * 0.4} {h * 0.1} {w * 0.9} {h * 0.4} Q {w * 0.6} {h * 0.9} {w * 0.1} {h * 0.6} Z" 
              fill="{cols['c2']}" opacity="0.6"/>
      </g>

      <!-- Fluid 3D Wave Ribbon Layer 1 -->
      <path d="M -50 {h * 0.7} Q {w * 0.3} {h * 0.2} {w * 0.65} {h * 0.55} T {w + 50} {h * 0.3} L {w + 50} {h + 50} L -50 {h + 50} Z" 
            fill="url(#ribbon-grad-1)"/>

      <!-- Fluid 3D Wave Ribbon Layer 2 -->
      <path d="M -50 {h * 0.85} Q {w * 0.25} {h * 0.4} {w * 0.6} {h * 0.75} T {w + 50} {h * 0.5} L {w + 50} {h + 50} L -50 {h + 50} Z" 
            fill="url(#ribbon-grad-2)"/>

      <!-- Crisp Topographic / Cyber Contour Lines -->
      <path d="M -50 {h * 0.7} Q {w * 0.3} {h * 0.2} {w * 0.65} {h * 0.55} T {w + 50} {h * 0.3}" 
            fill="none" stroke="{cols['c1']}" stroke-width="2.5" opacity="0.85"/>

      <path d="M -50 {h * 0.75} Q {w * 0.28} {h * 0.25} {w * 0.63} {h * 0.6} T {w + 50} {h * 0.35}" 
            fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.5"/>

      <!-- Minimalist Metadata Brand Watermark -->
      <text x="{w - 20}" y="{h - 16}" fill="#64748B" font-family="system-ui, sans-serif" font-size="10" font-weight="600" text-anchor="end" letter-spacing="2">
        {w}×{h} • OLED MASTER
      </text>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "theme": theme,
        "aspect_ratio": aspect_ratio,
        "width": w,
        "height": h,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
