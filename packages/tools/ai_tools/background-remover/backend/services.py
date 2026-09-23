import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def remove_background(self, image_base64):
            return {"success": True, "image_url": image_base64}
    ai_client = MockAIClient()

async def process_remove_background(
    image_base64: str,
    model_variant: str = "birefnet",
    background_replacement: str = "transparent",
    bg_color: str = "#ffffff"
) -> Dict[str, Any]:
    start_time = time.time()

    # Query local background remover
    result = await ai_client.remove_background(image_base64)
    cutout_url = result.get("image_url", image_base64)

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "cutout_image_url": cutout_url,
        "original_image_url": image_base64,
        "model_variant": model_variant,
        "background_replacement": background_replacement,
        "bg_color": bg_color,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_rembg")
    }
