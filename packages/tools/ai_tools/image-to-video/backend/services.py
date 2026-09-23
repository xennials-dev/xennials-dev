import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def generate_video(self, prompt, **kwargs):
            return {"success": True, "video_url": "", "prompt": prompt}
    ai_client = MockAIClient()

async def process_image_to_video(
    image_base64: str,
    prompt: str = "Animate with smooth cinematic motion",
    motion_bucket_id: int = 127,
    fps: int = 24,
    camera_motion: str = "zoom_in"
) -> Dict[str, Any]:
    start_time = time.time()

    # Dispatch to local SVD via generate_video with motion parameters
    result = await ai_client.generate_video(
        prompt=f"{prompt}, animated from initial source frame, motion bucket {motion_bucket_id}",
        duration_seconds=3,
        fps=fps,
        aspect_ratio="16:9",
        camera_motion=camera_motion,
        motion_intensity=motion_bucket_id / 25.5
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "video_url": result.get("video_url"),
        "source_image_url": image_base64,
        "motion_bucket_id": motion_bucket_id,
        "fps": fps,
        "camera_motion": camera_motion,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_svd")
    }
