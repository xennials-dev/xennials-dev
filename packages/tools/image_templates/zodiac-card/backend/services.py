import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def generate_image(self, prompt, **kwargs):
            return {"success": True, "image_url": "", "prompt": prompt}
    ai_client = MockAIClient()

ZODIAC_ARCHETYPES = {
    "aries": "The Ram, Fire Element, Mars ruler, bold warrior dynamic with fiery horns and blazing sunburst",
    "taurus": "The Bull, Earth Element, Venus ruler, grounded celestial bull crowned in lush floral vines and starlight",
    "gemini": "The Celestial Twins, Air Element, Mercury ruler, dual harmonized cosmic beings holding ethereal mirrors",
    "cancer": "The Crab, Water Element, Moon ruler, shimmering silver crustacean under full lunar tide and pearl reflections",
    "leo": "The Lion, Fire Element, Sun ruler, majestic golden-maned solar lion radiating coronas and regal strength",
    "virgo": "The Maiden, Earth Element, Mercury ruler, serene celestial harvest goddess holding wheat and glowing constellations",
    "libra": "The Scales, Air Element, Venus ruler, perfectly balanced ornate brass scales floating amidst astral clouds",
    "scorpio": "The Scorpion, Water Element, Pluto ruler, mysterious bioluminescent scorpion with crystalline stinger and shadow mist",
    "sagittarius": "The Archer Centaur, Fire Element, Jupiter ruler, mythical archer drawing cosmic bow aimed at the galactic core",
    "capricorn": "The Sea-Goat, Earth Element, Saturn ruler, majestic horned creature with spiral horns and shimmering iridescent tail",
    "aquarius": "The Water Bearer, Air Element, Uranus ruler, celestial angel pouring rivers of cosmic starlight from an ornate urn",
    "pisces": "The Dual Koi Fish, Water Element, Neptune ruler, two ethereal glowing fish swimming in sacred yin-yang infinity circle"
}

STYLE_PROMPTS = {
    "gold_art_nouveau": "Alphonse Mucha Art Nouveau tarot card, intricate 24k gold foil embossed borders, elegant filigree, decorative botanical arches, museum masterpiece",
    "celestial_nebula": "Deep cosmic space astrophotography aesthetic, Hubble telescope glowing nebula, hyper-detailed distant galaxies, brilliant star clusters, velvet black void",
    "sacred_geometry": "Clean minimalist sacred geometry vector illustration, fine metallic gold line art, esoteric astrological glyphs, modern occult luxury",
    "vintage_woodcut": "Authentic 16th century Renaissance woodcut print, Albrecht Dürer engraving style, sepia antique textured parchment paper, etched ink linework",
    "cyberpunk_constellation": "Neon cyberpunk astral card, holographic wireframe constellation lines, glowing cyan and violet neon runes, dark circuit board background"
}

ASPECT_DIMENSIONS = {
    "2:3": (800, 1200),
    "1:1": (1024, 1024),
    "9:16": (720, 1280)
}

async def process_zodiac_card(
    zodiac_sign: str = "leo",
    card_style: str = "gold_art_nouveau",
    card_title: str = "",
    aspect_ratio: str = "2:3"
) -> Dict[str, Any]:
    start_time = time.time()

    zodiac_desc = ZODIAC_ARCHETYPES.get(zodiac_sign, "astrological sign")
    style_desc = STYLE_PROMPTS.get(card_style, "tarot card design")
    width, height = ASPECT_DIMENSIONS.get(aspect_ratio, (800, 1200))

    title_clause = f", lower banner elegantly inscribed with '{card_title}'" if card_title else ""
    prompt = f"Tarot card illustration of {zodiac_desc}, {style_desc}{title_clause}, ornate tarot framing, 8k resolution, immaculate art"

    result = await ai_client.generate_image(
        prompt=prompt,
        width=width,
        height=height
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "card_url": result.get("image_url"),
        "zodiac_sign": zodiac_sign,
        "card_style": card_style,
        "card_title": card_title,
        "aspect_ratio": aspect_ratio,
        "dimensions": {"width": width, "height": height},
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_diffusers_sdxl")
    }
