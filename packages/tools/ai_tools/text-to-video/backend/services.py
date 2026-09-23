import time
import os
import sys
from typing import Dict, Any

# Ensure core client is accessible
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def generate_video(self, prompt, **kwargs):
            return {"success": True, "video_url": "", "prompt": prompt}
        async def generate_text(self, prompt, **kwargs):
            return prompt
    ai_client = MockAIClient()

MOTION_PROMPT_MAP = {
    "zoom_in": "slow dynamic zoom in, forward dolly motion, cinematic depth, focal focus tightening",
    "zoom_out": "sweeping zoom out, pull back reveal, wide perspective expanding, cinematic framing",
    "pan_left": "smooth tracking camera pan left to right, horizontal perspective shift, fluid motion",
    "pan_right": "fluid tracking camera pan right, cinematic horizontal translation, steady movement",
    "orbit": "360 smooth orbit camera rotation around subject, 3D volumetric parallax",
    "static": "locked-off static tripod shot, subtle natural environmental wind and atmospheric movement"
}

async def process_video_generation(
    prompt: str,
    negative_prompt: str = "jittery, distorted, morphing, blurry",
    duration_seconds: int = 3,
    fps: int = 24,
    aspect_ratio: str = "16:9",
    camera_motion: str = "zoom_in",
    motion_intensity: float = 5.0,
    enhance_prompt: bool = True
) -> Dict[str, Any]:
    start_time = time.time()

    motion_desc = MOTION_PROMPT_MAP.get(camera_motion, "cinematic motion")
    full_prompt = f"{prompt}, {motion_desc}"

    # Prompt enrichment via local Ollama if active
    enhanced_prompt = full_prompt
    if enhance_prompt:
        try:
            enrich_system = (
                "You are an expert video director for AnimateDiff and CogVideoX. "
                "Describe camera movement, lighting changes, character action, and physics concisely. "
                "Keep under 50 words."
            )
            enriched = await ai_client.generate_text(
                prompt=f"Enhance this video generation prompt: '{prompt}' with camera motion '{camera_motion}'",
                system_prompt=enrich_system
            )
            if enriched and not enriched.startswith("[Xennials"):
                enhanced_prompt = f"{enriched}, {motion_desc}"
        except Exception:
            pass

    result = await ai_client.generate_video(
        prompt=enhanced_prompt,
        negative_prompt=negative_prompt,
        duration_seconds=duration_seconds,
        fps=fps,
        aspect_ratio=aspect_ratio,
        camera_motion=camera_motion,
        motion_intensity=motion_intensity
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "video_url": result.get("video_url"),
        "original_prompt": prompt,
        "enhanced_prompt": enhanced_prompt,
        "duration_seconds": duration_seconds,
        "fps": fps,
        "aspect_ratio": aspect_ratio,
        "dimensions": result.get("dimensions", {"width": 1280, "height": 720}),
        "camera_motion": camera_motion,
        "motion_intensity": motion_intensity,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_ai")
    }
