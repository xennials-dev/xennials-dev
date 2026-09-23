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

HAIRSTYLE_TERMS = {
    "fade": "modern low skin fade haircut, clean trimmed sides, textured pompadour top",
    "buzz_cut": "sharp military buzz cut, defined hairline, uniform short clipper trim",
    "bob": "chic French chin-length bob cut, sleek smooth hair, subtle bevel",
    "pixie": "textured modern pixie cut, soft tapered neck, playful wispy bangs",
    "long_wavy": "voluminous long flowing wavy locks, healthy silky shine, natural soft waves",
    "curls": "defined tight curly spirals, vibrant bounce, rich natural afro texture",
    "braids": "neat intricate box braids, clean parted scalp lines, stylish cornrows"
}

COLOR_TERMS = {
    "blonde": "platinum ash blonde hair color with cool luminous highlights",
    "black": "glossy raven black hair color with deep blue undertone",
    "brown": "rich chocolate chestnut brown hair with warm caramel undertones",
    "copper": "radiant copper auburn ginger hair color, natural warm glint",
    "silver": "sleek silver metallic gray hair, futuristic chrome sheen",
    "pink": "vibrant pastel rose pink hair, soft neon gradient",
    "cyan": "electric cyan blue hair color, cyberpunk vibrant dye",
    "original": "original natural hair color"
}

async def process_hairstyle_change(
    image_base64: str,
    hairstyle: str = "bob",
    hair_color: str = "copper",
    strength: float = 0.75
) -> Dict[str, Any]:
    start_time = time.time()

    hair_desc = HAIRSTYLE_TERMS.get(hairstyle, "stylish modern haircut")
    color_desc = COLOR_TERMS.get(hair_color, "natural hair color")
    prompt = f"Portrait of person with {hair_desc}, {color_desc}, maintaining exact facial identity, realistic skin pores, cinematic studio lighting"

    result = await ai_client.transform_image(
        image_base64=image_base64,
        prompt=prompt,
        strength=strength,
        style="hairstyle_transfer"
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "result_image_url": result.get("image_url", image_base64),
        "original_image_url": image_base64,
        "hairstyle": hairstyle,
        "hair_color": hair_color,
        "strength": strength,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_controlnet_inpaint")
    }
