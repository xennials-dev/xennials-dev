from typing import List, Dict, Any

class EmojiService:
    EMOJI_DATABASE = [
        # Smileys & Emotion
        {"char": "😀", "name": "grinning face", "category": "smileys", "keywords": ["happy", "smile", "joy"]},
        {"char": "😂", "name": "face with tears of joy", "category": "smileys", "keywords": ["laugh", "cry", "lol", "funny"]},
        {"char": "🥹", "name": "face holding back tears", "category": "smileys", "keywords": ["proud", "emotional", "gratitude"]},
        {"char": "😍", "name": "smiling face with heart-eyes", "category": "smileys", "keywords": ["love", "crush", "adore"]},
        {"char": "🤩", "name": "star-struck", "category": "smileys", "keywords": ["excited", "star", "amazing"]},
        {"char": "😎", "name": "smiling face with sunglasses", "category": "smileys", "keywords": ["cool", "chill", "summer"]},
        {"char": "🔥", "name": "fire", "category": "objects", "keywords": ["lit", "hot", "flame", "trend"]},
        {"char": "✨", "name": "sparkles", "category": "objects", "keywords": ["magic", "shine", "stars", "clean", "ai"]},
        {"char": "🚀", "name": "rocket", "category": "travel", "keywords": ["launch", "fast", "space", "crypto", "moon"]},
        {"char": "🎉", "name": "party popper", "category": "activities", "keywords": ["celebrate", "party", "tada"]},
        {"char": "❤️", "name": "red heart", "category": "symbols", "keywords": ["love", "heart", "like"]},
        {"char": "💯", "name": "hundred points", "category": "symbols", "keywords": ["100", "score", "perfect"]},
        {"char": "👑", "name": "crown", "category": "objects", "keywords": ["king", "queen", "royal", "winner"]},
        {"char": "💎", "name": "gem stone", "category": "objects", "keywords": ["diamond", "rich", "crystal"]},
        {"char": "🤖", "name": "robot", "category": "smileys", "keywords": ["bot", "ai", "tech"]},
        {"char": "⚡", "name": "high voltage", "category": "symbols", "keywords": ["lightning", "thunder", "power", "energy"]},
        {"char": "🍕", "name": "pizza", "category": "food", "keywords": ["cheese", "food", "slice", "dinner"]},
        {"char": "☕", "name": "hot beverage", "category": "food", "keywords": ["coffee", "tea", "morning", "cafe"]},
        {"char": "🌸", "name": "cherry blossom", "category": "nature", "keywords": ["flower", "spring", "sakura", "pink"]},
        {"char": "🐱", "name": "cat face", "category": "nature", "keywords": ["pet", "kitty", "cute", "meow"]}
    ]

    @classmethod
    def search_emojis(cls, query: str = "", category: str = "all") -> List[Dict[str, Any]]:
        results = cls.EMOJI_DATABASE
        if category and category != "all":
            results = [e for e in results if e["category"] == category]
            
        if query:
            q = query.lower()
            results = [
                e for e in results
                if q in e["name"].lower() or any(q in kw.lower() for kw in e["keywords"]) or q == e["char"]
            ]
            
        return results
