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

ART_STYLES_MAP = {
    "starry_night": "Vincent van Gogh Starry Night style, dynamic swirling impasto oil strokes, luminous deep cobalt blue and glowing crescent gold",
    "monet_impressionism": "Claude Monet impressionist masterpiece, dappled natural sunlight, soft broken brushstrokes, pastel water garden palette",
    "ukiyo_e": "Hokusai Japanese Ukiyo-e woodblock print, traditional sumi-e ink outlines, flat color gradients, washi paper texture",
    "picasso_cubism": "Pablo Picasso cubist oil painting, fractured geometric planes, analytical angular perspective, earth tone palette",
    "synthwave": "1980s retro synthwave aesthetic, vibrant neon wireframe grid, blazing sunset gradient, magenta and cyan volumetric glow",
    "stained_glass": "intricate Gothic stained glass window, dark lead cames framing translucent jewel-toned glass, backlit radiance",
    "charcoal": "expressive expressive fine art charcoal sketch, dramatic chiaroscuro shading, smudged carbon on heavy rag paper"
}

async def process_style_transfer(
    image_base64: str,
    art_style: str = "starry_night",
    style_weight: float = 0.8,
    preserve_color: bool = False
) -> Dict[str, Any]:
    start_time = time.time()

    style_prompt = ART_STYLES_MAP.get(art_style, "curated fine art style")
    color_clause = ", preserving source image color distribution" if preserve_color else ""
    full_prompt = f"Fine art rendering of scene in {style_prompt}{color_clause}, museum quality masterpiece"

    result = await ai_client.transform_image(
        image_base64=image_base64,
        prompt=full_prompt,
        strength=style_weight,
        style=art_style
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "result_image_url": result.get("image_url", image_base64),
        "original_image_url": image_base64,
        "art_style": art_style,
        "style_weight": style_weight,
        "preserve_color": preserve_color,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_style_transfer")
    }
