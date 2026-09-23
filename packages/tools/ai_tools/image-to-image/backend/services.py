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
            return {"success": True, "image_url": image_base64, "prompt": prompt}
        async def generate_text(self, prompt, **kwargs):
            return prompt
    ai_client = MockAIClient()

STYLE_MODIFIERS = {
    "photorealistic": "hyper-realistic photograph, 8k resolution, raw photo, sharp focus, natural volumetric lighting",
    "cyberpunk": "neon lights, cyberpunk aesthetic, holographic reflections, futuristic gritty city vibes, purple and teal glow",
    "watercolor": "delicate watercolor on textured paper, soft bleeding pastel edges, artistic splatters, translucent washes",
    "anime": "vibrant Japanese studio anime aesthetic, crisp outlines, expressive shading, key visual quality",
    "clay": "claymation, hand-sculpted plasticine, stop-motion texture, soft studio rim lighting, playful depth of field",
    "pixel_art": "16-bit retro pixel art, clean dithering, limited palette, nostalgic arcade game aesthetic",
    "oil_painting": "heavy impasto oil painting, thick visible palette knife strokes, classical museum fine art",
    "none": ""
}

async def process_image_to_image(
    image_base64: str,
    prompt: str,
    negative_prompt: str = "blurry, low quality, distorted, deformed",
    strength: float = 0.75,
    style_preset: str = "cyberpunk",
    enhance_prompt: bool = True
) -> Dict[str, Any]:
    start_time = time.time()

    style_suffix = STYLE_MODIFIERS.get(style_preset, "")
    full_prompt = f"{prompt}, {style_suffix}".strip(", ")

    # Prompt enhancement via local LLM if requested
    enhanced_prompt = full_prompt
    if enhance_prompt:
        try:
            enrich_system = (
                "You are an expert prompt engineer for Stable Diffusion img2img transformations. "
                "Enrich the description to preserve core subject structure while describing the target artistic style. "
                "Keep under 50 words."
            )
            enriched = await ai_client.generate_text(
                prompt=f"Transform source image with concept: '{prompt}' and style '{style_preset}'",
                system_prompt=enrich_system
            )
            if enriched and not enriched.startswith("[Xennials"):
                enhanced_prompt = f"{enriched}, {style_suffix}".strip(", ")
        except Exception:
            pass

    result = await ai_client.transform_image(
        image_base64=image_base64,
        prompt=enhanced_prompt,
        strength=strength,
        style=style_preset
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "original_image_url": image_base64,
        "transformed_image_url": result.get("image_url", image_base64),
        "original_prompt": prompt,
        "enhanced_prompt": enhanced_prompt,
        "strength": strength,
        "style_preset": style_preset,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_ai")
    }
