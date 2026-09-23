import base64
import random

def generate_clip_art(subject: str, category: str, outline_weight: str, color_palette: str, bg_transparent: bool) -> dict:
    palettes = {
        "vibrant": ["#FF5722", "#4CAF50", "#2196F3", "#FFEB3B", "#9C27B0"],
        "pastel": ["#FFB7B2", "#B5EAD7", "#C7CEEA", "#E2F0CB", "#FFDAC1"],
        "flat": ["#2C3E50", "#E74C3C", "#3498DB", "#2ECC71", "#F1C40F"],
        "monochrome": ["#212121", "#757575", "#BDBDBD", "#E0E0E0", "#FFFFFF"]
    }
    selected_colors = palettes.get(color_palette, palettes["vibrant"])
    stroke_w = "6" if outline_weight == "bold" else "3" if outline_weight == "medium" else "1.5"
    
    bg_style = "none" if bg_transparent else "#FFFFFF"
    
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
      <rect width="600" height="600" fill="{bg_style}" rx="24"/>
      <defs>
        <filter id="sticker-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.15"/>
        </filter>
      </defs>
      
      <!-- Main Clip Art Group -->
      <g filter="url(#sticker-shadow)" transform="translate(100, 80)">
        <!-- Outer Sticker White Outline -->
        <path d="M 50 150 C 30 70 120 20 200 40 C 280 20 370 70 350 150 C 390 230 330 350 200 360 C 70 350 10 230 50 150 Z" 
              fill="#FFFFFF" stroke="#222222" stroke-width="{stroke_w}" stroke-linejoin="round"/>
              
        <!-- Primary Body -->
        <path d="M 65 150 C 45 80 130 35 200 55 C 270 35 355 80 335 150 C 370 220 315 335 200 345 C 85 335 30 220 65 150 Z" 
              fill="{selected_colors[0]}" stroke="#111111" stroke-width="{stroke_w}"/>
              
        <!-- Highlight / Shine layer -->
        <ellipse cx="140" cy="110" rx="40" ry="20" fill="#FFFFFF" opacity="0.6" transform="rotate(-30 140 110)"/>
        
        <!-- Secondary accent details -->
        <circle cx="200" cy="180" r="45" fill="{selected_colors[1]}" stroke="#111111" stroke-width="{stroke_w}"/>
        <path d="M 175 180 L 225 180 M 200 155 L 200 205" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        
        <!-- Playful sparkles -->
        <polygon points="320,60 326,75 341,81 326,87 320,102 314,87 299,81 314,75" fill="{selected_colors[2]}" stroke="#111111" stroke-width="2"/>
        <polygon points="60,260 64,272 76,276 64,280 60,292 56,280 44,276 56,272" fill="{selected_colors[3]}" stroke="#111111" stroke-width="2"/>
      </g>
      
      <!-- Label Banner -->
      <rect x="150" y="480" width="300" height="50" rx="15" fill="#1A1C23" stroke="#2D3748" stroke-width="2"/>
      <text x="300" y="512" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" letter-spacing="1">
        CLIP ART: {subject.upper()[:20]}
      </text>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    data_uri = f"data:image/svg+xml;base64,{b64_svg}"
    
    return {
        "status": "success",
        "subject": subject,
        "category": category,
        "image_data": data_uri,
        "format": "svg"
    }
