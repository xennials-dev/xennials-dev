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

ANIME_STYLES_MAP = {
    "ghibli": "Studio Ghibli aesthetic, Hayao Miyazaki masterpiece, soft traditional watercolor background, delicate clean lineart, nostalgic countryside sunlight",
    "shinkai": "Makoto Shinkai visual novel aesthetic, Your Name style, stunning volumetric sky with luminous cumulus clouds, radiant golden hour lighting, cinematic bokeh",
    "shonen": "modern high-budget action shonen anime key visual, crisp razor-sharp linework, bold cell shading, heroic dramatic camera angle",
    "retro_90s": "vintage 1990s retro cel anime still, classic hand-painted animation cel look, subtle VHS scanline warmth, nostalgic pastel colors",
    "edgerunner": "Studio Trigger Cyberpunk Edgerunners style, intense neon yellow and magenta palette, heavy graphic ink shadows, vibrant anime cyberware",
    "chibi": "ultra-cute kawaii chibi character avatar, large sparkling glossy anime eyes, adorable simplified proportions, pastel playful aesthetic"
}

EMOTION_MAP = {
    "confident": "confident gentle smile, bright focused eyes",
    "happy": "radiant cheerful expression, open beaming smile, blushing cheeks",
    "serene": "peaceful serene expression, gentle calm gaze",
    "determined": "intense determined gaze, focused hero expression"
}

async def process_anime_portrait(
    image_base64: str,
    anime_style: str = "ghibli",
    expression: str = "confident",
    strength: float = 0.75
) -> Dict[str, Any]:
    start_time = time.time()

    style_desc = ANIME_STYLES_MAP.get(anime_style, "anime portrait key visual")
    emotion_desc = EMOTION_MAP.get(expression, "confident expression")

    prompt = (
        f"Masterpiece anime character portrait of person from source photo, preserving distinct hair color and eye shape, "
        f"{style_desc}, {emotion_desc}, trending on pixiv, detailed face, gorgeous Japanese anime art"
    )

    result = await ai_client.transform_image(
        image_base64=image_base64,
        prompt=prompt,
        strength=strength,
        style=anime_style
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "result_image_url": result.get("image_url", image_base64),
        "original_image_url": image_base64,
        "anime_style": anime_style,
        "expression": expression,
        "strength": strength,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_animagine_xl")
    }
