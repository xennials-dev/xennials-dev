import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def transform_image(self, image_base64, prompt, **kwargs):
            return {"success": True, "image_url": image_base64}
    ai_client = MockAIClient()

THEME_PROMPTS = {
    "royal_renaissance": "Regal Renaissance pet oil painting, majestic royal velvet cape with golden embroideries, aristocratic brass medal, stately baroque palace interior, Rembrandt lighting",
    "cyberpunk_scout": "Futuristic cyberpunk pet portrait, glowing cybernetic armor plates, holographic neon collar, moody rain-slicked sci-fi city background, volumetric teal and magenta light",
    "pixar_3d": "Cute stylized 3D animated Disney Pixar character aesthetic, large expressive glossy eyes, soft fluffy fur subsurface scattering, warm cinematic studio rim light",
    "astronaut": "Heroic astronaut pet in miniature detailed NASA space suit, cosmic starry nebula and glowing earth in background, crisp reflection on helmet visor",
    "oil_canvas": "Classic fine art oil painting pet portrait, visible master impasto brushstrokes, rich textures, timeless museum composition"
}

async def process_pet_portrait(
    image_base64: str,
    theme: str = "royal_renaissance",
    pet_name: str = "",
    strength: float = 0.75
) -> Dict[str, Any]:
    start_time = time.time()

    theme_desc = THEME_PROMPTS.get(theme, "regal pet portrait")
    name_clause = f", brass plaque engraved with '{pet_name}'" if pet_name else ""
    prompt = f"Portrait of exact pet in source photo, preserving distinct fur markings and eye shape, dressed in {theme_desc}{name_clause}, hyper-detailed, masterpiece"

    result = await ai_client.transform_image(
        image_base64=image_base64,
        prompt=prompt,
        strength=strength,
        style=theme
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "result_image_url": result.get("image_url", image_base64),
        "original_image_url": image_base64,
        "theme": theme,
        "pet_name": pet_name,
        "strength": strength,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_controlnet_pet")
    }
