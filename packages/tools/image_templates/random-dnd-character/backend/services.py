import base64
import random

RACES = ["High Elf", "Mountain Dwarf", "Tiefling", "Dragonborn", "Human", "Half-Orc", "Gnome", "Halfling"]
CLASSES = ["Paladin", "Wizard", "Rogue", "Barbarian", "Druid", "Warlock", "Ranger", "Bard"]
ALIGNMENTS = ["Lawful Good", "Neutral Good", "Chaotic Good", "Lawful Neutral", "True Neutral", "Chaotic Neutral", "Lawful Evil", "Chaotic Evil"]
NAMES = {
    "High Elf": ["Faerandil", "Aerin", "Sylas", "Valanthe"],
    "Mountain Dwarf": ["Thorin", "Dain", "Hilda", "Bruni"],
    "Tiefling": ["Malakor", "Kallista", "Zephyr", "Damakos"],
    "Dragonborn": ["Balasar", "Donaar", "Medrash", "Shedinn"],
    "Human": ["Gareth", "Elena", "Roderick", "Cassian"],
    "Half-Orc": ["Grommash", "Krag", "Valka", "Thokk"],
    "Gnome": ["Bimble", "Fizban", "Zanna", "Tink"],
    "Halfling": ["Meriadoc", "Rosie", "Finnegan", "Milo"]
}

def roll_stat() -> int:
    dice = [random.randint(1, 6) for _ in range(4)]
    dice.sort(reverse=True)
    return sum(dice[:3])

def generate_dnd_character(race: str = None, dnd_class: str = None) -> dict:
    selected_race = race if race and race in RACES else random.choice(RACES)
    selected_class = dnd_class if dnd_class and dnd_class in CLASSES else random.choice(CLASSES)
    alignment = random.choice(ALIGNMENTS)
    name = random.choice(NAMES.get(selected_race, ["Adventurer"]))

    stats = {
        "STR": roll_stat(),
        "DEX": roll_stat(),
        "CON": roll_stat(),
        "INT": roll_stat(),
        "WIS": roll_stat(),
        "CHA": roll_stat()
    }

    # Class-specific emblem color schemes
    class_colors = {
        "Paladin": {"crest": "#F59E0B", "glow": "#FEF3C7", "icon": "🛡️"},
        "Wizard": {"crest": "#3B82F6", "glow": "#DBEAFE", "icon": "🔮"},
        "Rogue": {"crest": "#10B981", "glow": "#D1FAE5", "icon": "🗡️"},
        "Barbarian": {"crest": "#EF4444", "glow": "#FEE2E2", "icon": "🪓"},
        "Druid": {"crest": "#16A34A", "glow": "#DCFCE7", "icon": "🌿"},
        "Warlock": {"crest": "#8B5CF6", "glow": "#EDE9FE", "icon": "👁️"},
        "Ranger": {"crest": "#059669", "glow": "#A7F3D0", "icon": "🏹"},
        "Bard": {"crest": "#EC4899", "glow": "#FCE7F3", "icon": "🎵"}
    }
    theme = class_colors.get(selected_class, class_colors["Paladin"])

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 700" width="100%" height="100%">
      <defs>
        <!-- Ancient Fantasy Parchment Gradient -->
        <linearGradient id="parchment" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2D1F17"/>
          <stop offset="50%" stop-color="#1E140F"/>
          <stop offset="100%" stop-color="#0F0A07"/>
        </linearGradient>

        <linearGradient id="shield-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="{theme['crest']}"/>
          <stop offset="100%" stop-color="#3D1A0A"/>
        </linearGradient>

        <filter id="card-emboss">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000000" flood-opacity="0.7"/>
        </filter>
      </defs>

      <!-- Parchment Card Frame -->
      <rect x="20" y="20" width="460" height="660" rx="20" fill="url(#parchment)" stroke="#D4AF37" stroke-width="3" filter="url(#card-emboss)"/>
      <rect x="30" y="30" width="440" height="640" rx="14" fill="none" stroke="#6B4E28" stroke-width="1.5" stroke-dasharray="8 4"/>

      <!-- Top Character Title Banner -->
      <g transform="translate(50, 45)">
        <rect width="400" height="60" rx="10" fill="#140C07" stroke="#D4AF37" stroke-width="1.5"/>
        <text x="200" y="32" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="20" font-weight="900" text-anchor="middle" letter-spacing="2">
          {name.upper()}
        </text>
        <text x="200" y="50" fill="{theme['crest']}" font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="1">
          {selected_race.upper()} • {selected_class.upper()} • {alignment.upper()}
        </text>
      </g>

      <!-- Center Portrait / Heraldic Crest Motif -->
      <g transform="translate(150, 130)">
        <!-- Outer Laurel / Rune Ring -->
        <circle cx="100" cy="110" r="95" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="14 6"/>
        <!-- Inner Crest -->
        <path d="M 40 40 L 160 40 C 160 140 100 190 100 210 C 100 190 40 140 40 40 Z" fill="url(#shield-grad)" stroke="#D4AF37" stroke-width="3"/>
        
        <!-- Hero Silhouette / Crest Symbol -->
        <circle cx="100" cy="90" r="30" fill="#0C0805"/>
        <circle cx="100" cy="90" r="28" fill="{theme['crest']}" opacity="0.4"/>
        <path d="M 70 150 C 70 115 130 115 130 150 Z" fill="#0C0805"/>

        <!-- Weapon / Class Insignia -->
        <line x1="60" y1="60" x2="140" y2="140" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <line x1="140" y1="60" x2="60" y2="140" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="14" fill="{theme['crest']}"/>
      </g>

      <!-- Ability Scores Matrix (D&D 5e Standard) -->
      <g transform="translate(50, 390)">
        <!-- Background Plaque -->
        <rect width="400" height="150" rx="12" fill="#120A06" stroke="#5C3D1E" stroke-width="1.5"/>

        <!-- Stat Boxes Grid -->
        <!-- Row 1: STR, DEX, CON -->
        <g transform="translate(20, 15)">
          <!-- STR -->
          <rect width="105" height="55" rx="8" fill="#1C110A" stroke="#D4AF37" stroke-width="1"/>
          <text x="52" y="22" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">STRENGTH</text>
          <text x="52" y="45" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="18" font-weight="900" text-anchor="middle">{stats['STR']}</text>

          <!-- DEX -->
          <rect x="125" width="105" height="55" rx="8" fill="#1C110A" stroke="#D4AF37" stroke-width="1"/>
          <text x="177" y="22" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">DEXTERITY</text>
          <text x="177" y="45" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="18" font-weight="900" text-anchor="middle">{stats['DEX']}</text>

          <!-- CON -->
          <rect x="250" width="105" height="55" rx="8" fill="#1C110A" stroke="#D4AF37" stroke-width="1"/>
          <text x="302" y="22" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">CONSTITUTION</text>
          <text x="302" y="45" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="18" font-weight="900" text-anchor="middle">{stats['CON']}</text>
        </g>

        <!-- Row 2: INT, WIS, CHA -->
        <g transform="translate(20, 80)">
          <!-- INT -->
          <rect width="105" height="55" rx="8" fill="#1C110A" stroke="#D4AF37" stroke-width="1"/>
          <text x="52" y="22" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">INTELLIGENCE</text>
          <text x="52" y="45" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="18" font-weight="900" text-anchor="middle">{stats['INT']}</text>

          <!-- WIS -->
          <rect x="125" width="105" height="55" rx="8" fill="#1C110A" stroke="#D4AF37" stroke-width="1"/>
          <text x="177" y="22" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">WISDOM</text>
          <text x="177" y="45" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="18" font-weight="900" text-anchor="middle">{stats['WIS']}</text>

          <!-- CHA -->
          <rect x="250" width="105" height="55" rx="8" fill="#1C110A" stroke="#D4AF37" stroke-width="1"/>
          <text x="302" y="22" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">CHARISMA</text>
          <text x="302" y="45" fill="#F3E5AB" font-family="'Cinzel', serif" font-size="18" font-weight="900" text-anchor="middle">{stats['CHA']}</text>
        </g>
      </g>

      <!-- Bottom Flavor / HP & AC Badges -->
      <g transform="translate(50, 560)">
        <rect width="190" height="90" rx="10" fill="#140C07" stroke="#6B4E28" stroke-width="1.5"/>
        <text x="95" y="30" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">HIT POINTS</text>
        <text x="95" y="65" fill="#EF4444" font-family="'Cinzel', serif" font-size="24" font-weight="900" text-anchor="middle">
          {stats['CON'] + 8} HP
        </text>

        <rect x="210" width="190" height="90" rx="10" fill="#140C07" stroke="#6B4E28" stroke-width="1.5"/>
        <text x="305" y="30" fill="#A89F91" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">ARMOR CLASS</text>
        <text x="305" y="65" fill="#3B82F6" font-family="'Cinzel', serif" font-size="24" font-weight="900" text-anchor="middle">
          {10 + (stats['DEX'] - 10) // 2 + 2} AC
        </text>
      </g>
    </svg>"""

    b64_svg = base64.b64encode(svg.encode("utf-8")).decode("utf-8")
    return {
        "status": "success",
        "name": name,
        "race": selected_race,
        "dnd_class": selected_class,
        "alignment": alignment,
        "stats": stats,
        "image_data": f"data:image/svg+xml;base64,{b64_svg}",
        "format": "svg"
    }
