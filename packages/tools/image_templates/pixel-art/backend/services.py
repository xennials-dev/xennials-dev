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

BIT_DEPTH_STYLES = {
    "8bit_nes": "authentic 8-bit retro NES pixel art, strict 16-color palette, classic Famicom gaming visual, sharp pixel grid, no antialiasing",
    "gameboy_green": "classic original Game Boy DMG 4-shade pea soup green monochrome LCD pixel art, dot-matrix grid, nostalgic handheld aesthetic",
    "16bit_snes": "rich 16-bit SNES JRPG pixel art masterpiece, vibrant color dithering, Chrono Trigger / Secret of Mana aesthetic, pixel perfection",
    "32bit_arcade": "32-bit Neo-Geo arcade sprite art, smooth pixel gradient dithering, expressive Capcom / SNK arcade fighting game aesthetic",
    "isometric_city": "isometric pixel art diorama, Habbo / SimCity 2000 style, miniature detailed voxel architecture, clean pixel grid"
}

CATEGORY_CLAUSES = {
    "scene": "full panoramic environmental game scene, detailed pixel backdrop",
    "character_sprite": "clean character sprite sheet, isolated sprite pose on pure solid color background",
    "item_icon": "32x32 retro RPG inventory icon, centered item sprite with clean outline",
    "avatar": "retro gaming profile avatar portrait, detailed pixel bust"
}

async def process_pixel_art(
    prompt: str,
    bit_depth: str = "16bit_snes",
    category: str = "scene",
    pixel_scale: int = 8
) -> Dict[str, Any]:
    start_time = time.time()

    bit_desc = BIT_DEPTH_STYLES.get(bit_depth, "pixel art")
    cat_desc = CATEGORY_CLAUSES.get(category, "pixel art illustration")

    full_prompt = f"Pixel art of {prompt}, {cat_desc}, {bit_desc}, nearest neighbor pixel graphics, masterpiece pixel artwork"

    result = await ai_client.generate_image(
        prompt=full_prompt,
        width=1024,
        height=1024
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "pixel_image_url": result.get("image_url"),
        "prompt": prompt,
        "bit_depth": bit_depth,
        "category": category,
        "pixel_scale": pixel_scale,
        "dimensions": {"width": 1024, "height": 1024},
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_diffusers_pixel")
    }
