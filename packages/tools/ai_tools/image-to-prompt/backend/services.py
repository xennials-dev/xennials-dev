import time
import os
import sys
from typing import Dict, Any, List

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def extract_prompt_from_image(self, image_base64):
            return {"success": True, "prompt": "Cinematic 8k digital painting"}
    ai_client = MockAIClient()

FLAVOR_PROMPTS = {
    "detailed": "Describe the full scene in rich natural language, noting subject, lighting, perspective, colors, and camera lens.",
    "sdxl_tokens": "Format the output as comma-separated Stable Diffusion XL visual keywords, styles, and quality tags.",
    "anime_tags": "Format the output as booru-style anime tags, character traits, hair color, art style, and studio tags.",
    "compact": "Summarize the core visual concept in under 20 words as an actionable generative prompt."
}

async def process_image_to_prompt(
    image_base64: str,
    flavor: str = "sdxl_tokens",
    include_negative: bool = True
) -> Dict[str, Any]:
    start_time = time.time()

    # Query local vision model
    result = await ai_client.extract_prompt_from_image(image_base64)
    raw_prompt = result.get("prompt", "High quality digital artwork with dynamic lighting and detailed textures.")

    tokens = [t.strip() for t in raw_prompt.replace("\n", ", ").split(",") if len(t.strip()) > 2]
    if not tokens:
        tokens = ["photorealistic", "cinematic lighting", "high contrast", "masterpiece", "octane render"]

    negative_prompt = (
        "blurry, low quality, distorted, extra limbs, bad hands, watermark, grainy, oversaturated"
        if include_negative else ""
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "prompt": raw_prompt,
        "tokens": tokens[:12],
        "negative_prompt": negative_prompt,
        "flavor": flavor,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_vision_clip")
    }
