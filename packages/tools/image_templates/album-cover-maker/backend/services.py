import base64

def generate_album_cover(artist_name: str, album_title: str, genre: str, include_parental: bool, texture_overlay: bool) -> dict:
    genre_themes = {
        "synthwave": {
            "bg1": "#0F051D", "bg2": "#2C0B4D", "accent1": "#FF007F", "accent2": "#00F0FF",
            "font": "'Montserrat', sans-serif"
        },
        "dark_ambient": {
            "bg1": "#050608", "bg2": "#14171E", "accent1": "#94A3B8", "accent2": "#38BDF8",
            "font": "'Cinzel', serif"
        },
        "hiphop": {
            "bg1": "#0D0A08", "bg2": "#281D14", "accent1": "#F59E0B", "accent2": "#EF4444",
            "font": "'Impact', sans-serif"
        },
        "techno": {
            "bg1": "#080808", "bg2": "#1A1A1A", "accent1": "#10B981", "accent2": "#06B6D4",
            "font": "'Courier New', monospace"
        },
        "indie_rock": {
            "bg1": "#1E1815", "bg2": "#3C2E25", "accent1": "#FB923C", "accent2": "#E2E8F0",
            "font": "'Georgia', serif"
        }
    }
    theme = genre_themes.get(genre, genre_themes["synthwave"])

    parental_svg = """
      <!-- Parental Advisory Badge -->
      <g transform="translate(460, 520)">
        <rect width="115" height="55" rx="3" fill="#FFFFFF"/>
        <rect x="2" y="2" width="111" height="51" fill="#000000"/>
        <text x="57" y="16" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="8.5" font-weight="900" text-anchor="middle" letter-spacing="1">PARENTAL</text>
        <rect x="5" y="20" width="105" height="18" fill="#FFFFFF"/>
        <text x="57" y="33" fill="#000000" font-family="system-ui, sans-serif" font-size="11" font-weight="900" text-anchor="middle" letter-spacing="2">ADVISORY</text>
        <text x="57" y="48" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" text-anchor="middle" letter-spacing="0.5">EXPLICIT CONTENT</text>
      </g>
    """ if include_parental else ""

    texture_svg = """
      <!-- Vinyl Radial Rings Texture -->
      <g opacity="0.18">
        <circle cx="300" cy="300" r="180" fill="none" stroke="#FFFFFF" stroke-width="1"/>
        <circle cx="300" cy="300" r="220" fill="none" stroke="#FFFFFF" stroke-width="0.8"/>
        <circle cx="300" cy="300" r="255" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
        <circle cx="300" cy="300" r="285" fill="none" stroke="#FFFFFF" stroke-width="0.5"/>
      </g>
    """ if texture_overlay else ""

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <defs>
        <!-- Album Main Gradient -->
        <linearGradient id="album-cover-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="{theme['bg1']}"/>
          <stop offset="60%" stop-color="{theme['bg2']}"/>
          <stop offset="100%" stop-color="#020204"/>
        </linearGradient>

        <!-- Artwork Center Sphere -->
        <radialGradient id="art-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="{theme['accent2']}"/>
          <stop offset="65%" stop-color="{theme['accent1']}"/>
          <stop offset="100%" stop-color="{theme['bg1']}" stop-opacity="0"/>
        </radialGradient>

        <!-- Dramatic Vignette -->
        <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
          <stop offset="40%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.85"/>
        </radialGradient>

        <filter id="art-glow">
          <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Background Canvas -->
      <rect width="600" height="600" fill="url(#album-cover-grad)"/>

      <!-- Central Visual Element -->
      <g filter="url(#art-glow)">
        <circle cx="300" cy="270" r="130" fill="url(#art-core)"/>
        
        <!-- Abstract Monolith / Sun Geometry -->
        <polygon points="300,120 410,340 190,340" fill="none" stroke="{theme['accent1']}" stroke-width="3" opacity="0.8"/>
        <line x1="160" y1="340" x2="440" y2="340" stroke="{theme['accent2']}" stroke-width="2" opacity="0.6"/>
        <line x1="200" y1="360" x2="400" y2="360" stroke="{theme['accent2']}" stroke-width="1.5" opacity="0.4"/>
        <line x1="240" y1="380" x2="360" y2="380" stroke="{theme['accent2']}" stroke-width="1" opacity="0.2"/>
      </g>

      <!-- Central Floating Prism Core -->
      <circle cx="300" cy="270" r="45" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="300" cy="270" r="40" fill="{theme['bg1']}"/>
      <polygon points="300,245 320,285 280,285" fill="{theme['accent1']}"/>

      <!-- Vinyl Overlay if Enabled -->
      {texture_svg}

      <!-- Vignette Border Layer -->
      <rect width="600" height="600" fill="url(#vignette)"/>

      <!-- Typography Layer -->
      <!-- Artist Name Header -->
      <text x="300" y="70" fill="{theme['accent2']}" font-family={theme['font']} font-size="16" font-weight="700" text-anchor="middle" letter-spacing="6" opacity="0.9">
        {artist_name.upper()}
      </text>

      <!-- Album Title Banner -->
      <text x="300" y="470" fill="#FFFFFF" font-family={theme['font']} font-size="32" font-weight="900" text-anchor="middle" letter-spacing="3">
        {album_title.upper()}
      </text>

      <!-- Genre Catalog Tag -->
      <text x="40" y="555" fill="#64748B" font-family="system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="2">
        STEREO / LP-{genre.upper()[:4]}-2026
      </text>

      <!-- Parental Advisory -->
      {parental_svg}
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "artist_name": artist_name,
        "album_title": album_title,
        "genre": genre,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
