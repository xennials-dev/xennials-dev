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

ARCANA_SYMBOLISM = {
    "the_fool": "0 - The Fool, a carefree wanderer stepping off a precipice with white dog and knapsack, golden sun in sky",
    "the_magician": "I - The Magician, standing at altar with wand pointing to sky, cup, sword, pentacle, infinity symbol above head",
    "the_high_priestess": "II - The High Priestess, seated between black and white pillars Boaz and Jachin, veil of pomegranates, crescent moon at feet",
    "the_empress": "III - The Empress, fertile mother goddess crowned with twelve stars, velvet throne in lush wheat field and waterfall",
    "the_emperor": "IV - The Emperor, bearded ruler on stone cubic throne carved with ram heads, holding golden ankh scepter",
    "the_lovers": "VI - The Lovers, man and woman blessed by archangel Raphael beneath the Tree of Life and Tree of Knowledge",
    "the_chariot": "VII - The Chariot, armored warrior prince steering chariot flanked by black and white sphinxes beneath starry canopy",
    "strength": "VIII - Strength, serene woman gently closing the jaws of a lion, infinity symbol radiating above her head",
    "the_hermit": "IX - The Hermit, cloaked elder atop snowy peak holding staff and glowing lantern with six-pointed star",
    "wheel_of_fortune": "X - Wheel of Fortune, celestial spinning wheel flanked by Anubis, Sphinx, and Typhon amidst heavenly clouds",
    "death": "XIII - Death, black armored skeletal knight riding pale white horse carrying black banner with white mystic rose",
    "the_tower": "XVI - The Tower, stone fortress struck by lightning, crowned summit exploding, figures falling into rocky abyss",
    "the_star": "XVII - The Star, maiden pouring celestial water into pool and earth, large radiant eight-pointed golden star and seven stars",
    "the_moon": "XVIII - The Moon, full moon with face dripping dew, two towers, dog and wolf howling, crayfish crawling from deep water",
    "the_sun": "XIX - The Sun, radiant joyful golden sun with smiling human face, naked child on white horse, sunflowers blooming",
    "the_world": "XXI - The World, triumphant celestial dancer in laurel wreath, four living creatures in corners of the cosmos",
    "custom": "Mystical custom tarot arcana concept"
}

STYLE_PROMPTS = {
    "rider_waite": "classic Pamela Colman Smith 1909 Rider-Waite tarot style, hand-colored woodblock linework, iconic vintage esoteric symbolism",
    "gothic_occult": "dark gothic occult tarot card, obsidian and crimson tones, eerie mist, intricate arcane sigils and skull iconography",
    "golden_dawn": "opulent Hermetic Order of the Golden Dawn tarot, illuminated 24k gold foil filigree arches, celestial planetary correspondences",
    "cyberpunk_tarot": "cyberpunk 2099 tarot card, glowing neon circuitry, holographic avatars, cybernetic augmentations and synthwave aesthetic",
    "minimalist_sacred": "minimalist sacred geometry line art tarot card, delicate gold ink on matte midnight black cardstock, clean sacred geometry"
}

async def process_tarot_card(
    arcana_card: str = "the_moon",
    custom_prompt: str = "",
    tarot_style: str = "golden_dawn",
    card_state: str = "upright"
) -> Dict[str, Any]:
    start_time = time.time()

    arcana_desc = custom_prompt if (arcana_card == "custom" and custom_prompt) else ARCANA_SYMBOLISM.get(arcana_card, "Tarot card")
    style_desc = STYLE_PROMPTS.get(tarot_style, "tarot card illustration")
    orientation_clause = ", inverted reversed composition" if card_state == "reversed" else ""

    prompt = f"Tarot card of {arcana_desc}, {style_desc}{orientation_clause}, ornate tarot card border, Roman numerals, pristine 8k artwork"

    result = await ai_client.generate_image(
        prompt=prompt,
        width=800,
        height=1200
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "card_url": result.get("image_url"),
        "arcana_card": arcana_card,
        "tarot_style": tarot_style,
        "card_state": card_state,
        "dimensions": {"width": 800, "height": 1200},
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_diffusers_tarot")
    }
