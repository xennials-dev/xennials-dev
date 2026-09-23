from typing import List, Dict, Any

class KaomojiService:
    KAOMOJI_LIST = [
        {"char": "(⁠◕⁠ᴗ⁠◕⁠✿⁠)", "category": "happy", "name": "Flower Smile"},
        {"char": "(⁠≧⁠▽⁠≦⁠)", "category": "happy", "name": "Joy Squee"},
        {"char": "(⁠人⁠*⁠´⁠∀⁠｀⁠)⁠｡⁠*ﾟ⁠+", "category": "happy", "name": "Pure Sparkle"},
        {"char": "(⁠◠⁠‿⁠◕⁠)", "category": "happy", "name": "Playful Wink"},
        {"char": "(⁠♡⁠ω⁠♡⁠ ⁠)⁠ ⁠~⁠♪", "category": "love", "name": "In Love Whistle"},
        {"char": "(⁠ʃ⁠ƪ⁠＾⁠3⁠＾⁠）", "category": "love", "name": "Sweet Kiss"},
        {"char": "(⁠っ⁠˘⁠з⁠(⁠˘⁠⌣⁠˘⁠ ⁠)", "category": "love", "name": "Cheek Nuzzle"},
        {"char": "(=^･ω･^=)", "category": "cute", "name": "Cat Neko"},
        {"char": "ʕ⁠·⁠ᴥ⁠·⁠ʔ", "category": "cute", "name": "Teddy Bear"},
        {"char": "ฅ^•ﻌ•^ฅ", "category": "cute", "name": "Paw Paws"},
        {"char": "¯\\_(ツ)_/¯", "category": "shrug", "name": "Classic Shrug"},
        {"char": "╮(─▽─)╭", "category": "shrug", "name": "Carefree Shrug"},
        {"char": "(⁠｡⁠ŏ⁠﹏⁠ŏ⁠)", "category": "sad", "name": "Pouting Sad"},
        {"char": "(⁠ ⁠ꈨຶ⁠ ⁠˙̫̮⁠ ⁠ꈨຶ⁠ ⁠)", "category": "sad", "name": "Streaming Tears"},
        {"char": "(⁠ノ⁠｀⁠Д⁠´⁠)⁠ノ⁠彡⁠┻⁠━⁠┻", "category": "anger", "name": "Table Flip"},
        {"char": "(⁠ಠ⁠_⁠ಠ⁠)", "category": "anger", "name": "Disapproval"},
        {"char": "(⁠⑉⁠⊙⁠ȏ⁠⊙⁠⑉⁠)", "category": "shock", "name": "Blushing Shock"},
        {"char": "(⁠｡⁠･⁠ω⁠･⁠｡⁠)⁠ﾉ⁠♡", "category": "greeting", "name": "Cute Wave"}
    ]

    @classmethod
    def get_kaomoji(cls, category: str = "all", q: str = "") -> List[Dict[str, Any]]:
        results = cls.KAOMOJI_LIST
        if category and category != "all":
            results = [k for k in results if k["category"] == category]
        if q:
            query = q.lower()
            results = [k for k in results if query in k["name"].lower() or query in k["char"]]
        return results
