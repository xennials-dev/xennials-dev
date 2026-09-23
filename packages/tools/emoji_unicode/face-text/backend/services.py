from typing import List, Dict, Any

class FaceTextService:
    FACE_TEXT_DATA = [
        # Lenny Faces
        {"char": "( ͡° ͜ʖ ͡°)", "name": "Classic Lenny", "category": "lenny"},
        {"char": "( ͡~ ͜ʖ ͡°)", "name": "Winking Lenny", "category": "lenny"},
        {"char": "( ͡ʘ ͜ʖ ͡ʘ)", "name": "Big Eyes Lenny", "category": "lenny"},
        {"char": "( ͡° ʖ̯ ͡°)", "name": "Sad Lenny", "category": "lenny"},
        {"char": "( ͠° ͟ʖ ͡°)", "name": "Suspicious Lenny", "category": "lenny"},
        {"char": "ᕦ( ͡° ͜ʖ ͡°)ᕤ", "name": "Buff Lenny", "category": "lenny"},

        # Dongers & Battle
        {"char": "ヽ༼ຈل͜ຈ༽ﾉ", "name": "Raise Your Dongers", "category": "donger"},
        {"char": "ᕙ(▀̿̿Ĺ̯̿̿▀̿ ̿)ᕗ", "name": "Bouncer Donger", "category": "donger"},
        {"char": "(ง ͠° ͟ل͜ ͡°)ง", "name": "Fight Donger", "category": "donger"},
        {"char": "ᕦ(ò_óˇ)ᕤ", "name": "Flex Strong", "category": "donger"},
        {"char": "ᕙ(⇀‸↼‶)ᕗ", "name": "Super Flex", "category": "donger"},

        # Pointing & Action
        {"char": "(☞ﾟヮﾟ)☞", "name": "Right Finger Guns", "category": "action"},
        {"char": "☜(ﾟヮﾟ☜)", "name": "Left Finger Guns", "category": "action"},
        {"char": "︻デ═一", "name": "Sniper Rifle", "category": "action"},
        {"char": "⌐╦╦═─", "name": "Assault Rifle", "category": "action"},

        # Aesthetic Bios
        {"char": "⋆ ˚｡⋆୨୧˚", "name": "Ribbon Sparkle", "category": "bio"},
        {"char": "˚ ༘♡ ⋆｡˚", "name": "Floating Hearts", "category": "bio"},
        {"char": "✧˖°.", "name": "Dainty Sparkle", "category": "bio"},
        {"char": "𓍢ִ໋🌷͙֒", "name": "Tulip Aesthetic", "category": "bio"},
        {"char": "ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧", "name": "Thumbs Up Wink", "category": "bio"}
    ]

    @classmethod
    def get_faces(cls, category: str = "all", q: str = "") -> List[Dict[str, Any]]:
        results = cls.FACE_TEXT_DATA
        if category and category != "all":
            results = [f for f in results if f["category"] == category]
        if q:
            query = q.lower()
            results = [f for f in results if query in f["name"].lower() or query in f["char"]]
        return results
