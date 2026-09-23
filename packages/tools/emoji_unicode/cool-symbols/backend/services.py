from typing import List, Dict, Any

class CoolSymbolsService:
    SYMBOLS_DATA = [
        # Stars
        {"char": "★", "name": "Black Star", "category": "stars"},
        {"char": "☆", "name": "White Star", "category": "stars"},
        {"char": "✦", "name": "Black Four Pointed Star", "category": "stars"},
        {"char": "✧", "name": "White Four Pointed Star", "category": "stars"},
        {"char": "✩", "name": "Stress Outline Star", "category": "stars"},
        {"char": "✪", "name": "Circled White Star", "category": "stars"},
        {"char": "✫", "name": "Open Centre Black Star", "category": "stars"},
        {"char": "✬", "name": "Black Centre White Star", "category": "stars"},
        {"char": "✭", "name": "Outlined Black Star", "category": "stars"},
        {"char": "✮", "name": "Heavy Outlined Black Star", "category": "stars"},
        {"char": "✯", "name": "Pinwheel Star", "category": "stars"},
        {"char": "✰", "name": "Shadowed White Star", "category": "stars"},

        # Arrows
        {"char": "➔", "name": "Heavy Right Arrow", "category": "arrows"},
        {"char": "➜", "name": "Heavy Round-Tipped Right Arrow", "category": "arrows"},
        {"char": "➔", "name": "Right Arrow", "category": "arrows"},
        {"char": "➤", "name": "Black Rightwards Arrowhead", "category": "arrows"},
        {"char": "➥", "name": "Heavy Lower Right-Angled Arrow", "category": "arrows"},
        {"char": "➳", "name": "White-Feathered Rightwards Arrow", "category": "arrows"},
        {"char": "➵", "name": "Black-Feathered Rightwards Arrow", "category": "arrows"},
        {"char": "➸", "name": "Heavy Black-Feathered Arrow", "category": "arrows"},
        {"char": "➲", "name": "Circled Heavy White Rightwards Arrow", "category": "arrows"},

        # Hearts
        {"char": "♥", "name": "Black Heart Suit", "category": "hearts"},
        {"char": "♡", "name": "White Heart Suit", "category": "hearts"},
        {"char": "❥", "name": "Rotated Heavy Black Heart Bullet", "category": "hearts"},
        {"char": "❣", "name": "Heavy Heart Exclamation Mark", "category": "hearts"},
        {"char": "დ", "name": "Georgian Heart Letter", "category": "hearts"},

        # Geometry
        {"char": "▲", "name": "Black Up-Pointing Triangle", "category": "geometry"},
        {"char": "▼", "name": "Black Down-Pointing Triangle", "category": "geometry"},
        {"char": "◆", "name": "Black Diamond", "category": "geometry"},
        {"char": "◇", "name": "White Diamond", "category": "geometry"},
        {"char": "○", "name": "White Circle", "category": "geometry"},
        {"char": "●", "name": "Black Circle", "category": "geometry"},
        {"char": "■", "name": "Black Square", "category": "geometry"},
        {"char": "□", "name": "White Square", "category": "geometry"},

        # Music & Chess
        {"char": "♩", "name": "Quarter Note", "category": "music"},
        {"char": "♪", "name": "Eighth Note", "category": "music"},
        {"char": "♫", "name": "Beamed Eighth Notes", "category": "music"},
        {"char": "♬", "name": "Beamed Sixteenth Notes", "category": "music"},
        {"char": "♚", "name": "Black Chess King", "category": "chess"},
        {"char": "♛", "name": "Black Chess Queen", "category": "chess"},
        {"char": "♜", "name": "Black Chess Rook", "category": "chess"},
        {"char": "♝", "name": "Black Chess Bishop", "category": "chess"},
        {"char": "♞", "name": "Black Chess Knight", "category": "chess"},
        {"char": "♟", "name": "Black Chess Pawn", "category": "chess"}
    ]

    @classmethod
    def get_symbols(cls, category: str = "all", q: str = "") -> List[Dict[str, Any]]:
        results = cls.SYMBOLS_DATA
        if category and category != "all":
            results = [s for s in results if s["category"] == category]
        if q:
            query = q.lower()
            results = [s for s in results if query in s["name"].lower() or query in s["char"]]
        return results
