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

ATTIRE_PROMPTS = {
    "executive_suit": "wearing a bespoke tailored dark charcoal navy business executive suit, crisp white dress shirt, confident professional posture",
    "smart_blazer": "wearing an elegant tailored modern blazer over clean neutral crewneck, polished business casual executive look",
    "studio_knit": "wearing a minimalist premium black merino wool turtleneck, high-end creative director aesthetic",
    "tech_casual": "wearing a clean pressed light blue Oxford cotton button-down shirt, silicon valley tech leader styling",
    "healthcare": "wearing a crisp modern medical doctor lab coat, reassuring healthcare practitioner demeanor"
}

BACKDROP_PROMPTS = {
    "modern_office": "blurred high-end corporate office background, architectural glass and warm wood conference room depth of field",
    "studio_gray": "neutral studio portrait gradient gray backdrop, softbox beauty lighting, clean vignette",
    "architectural_brick": "chic creative loft interior, warm exposed brick with soft bokeh background",
    "urban_bokeh": "natural daylight outdoor city business district, soft sun flares, shallow depth of field"
}

async def process_headshot_generation(
    image_base64: str,
    attire: str = "executive_suit",
    backdrop: str = "modern_office",
    gender_presentation: str = "neutral"
) -> Dict[str, Any]:
    start_time = time.time()

    attire_desc = ATTIRE_PROMPTS.get(attire, "professional business attire")
    backdrop_desc = BACKDROP_PROMPTS.get(backdrop, "modern office background")

    prompt = (
        f"Award-winning corporate headshot photo of person from source image, {attire_desc}, {backdrop_desc}, "
        f"perfect natural eye contact, realistic skin texture with natural pores, cinematic 85mm portrait lens f/2.0, Rembrandt lighting, 8k RAW master"
    )

    result = await ai_client.transform_image(
        image_base64=image_base64,
        prompt=prompt,
        strength=0.72,
        style="headshot"
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "result_image_url": result.get("image_url", image_base64),
        "original_image_url": image_base64,
        "attire": attire,
        "backdrop": backdrop,
        "gender_presentation": gender_presentation,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_headshot_controlnet")
    }
