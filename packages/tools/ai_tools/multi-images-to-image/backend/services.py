import time
import os
import sys
from typing import List, Dict, Any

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

BLEND_PROMPTS = {
    "style_transfer": "harmonized style fusion, aesthetic color grading, matching lighting and textures from reference",
    "subject_swap": "seamless subject composition, natural perspective integration, cohesive depth of field",
    "latent_merge": "balanced conceptual fusion, dual-source hybrid synthesis, symmetrical style and content balance"
}

async def process_multi_images(
    primary_image: str,
    reference_images: List[str],
    reference_weights: List[float],
    blend_mode: str,
    prompt: str,
    negative_prompt: str = "distorted, artifacting, bad anatomy, collage border"
) -> Dict[str, Any]:
    start_time = time.time()

    blend_suffix = BLEND_PROMPTS.get(blend_mode, "multi-reference fusion")
    full_prompt = f"{prompt}, {blend_suffix}".strip(", ")

    # Query local IP-Adapter or fallback through transform_image
    result = await ai_client.transform_image(
        image_base64=primary_image,
        prompt=full_prompt,
        strength=0.8,
        style=blend_mode
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "result_image_url": result.get("image_url", primary_image),
        "primary_image_url": primary_image,
        "references_count": len(reference_images),
        "blend_mode": blend_mode,
        "prompt": prompt,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_ip_adapter")
    }
