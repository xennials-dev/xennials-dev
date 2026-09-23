import time
import base64
import httpx
from typing import Dict, Any, Tuple
import sys
import os

# Add core package path if needed
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    # Standalone fallback if running independently
    class MockAIClient:
        async def check_health(self): return {"ollama": False, "diffusers": False}
        async def generate_text(self, prompt, **kwargs): return prompt
        async def generate_image(self, prompt, **kwargs):
            return {"success": True, "image_url": "", "prompt": prompt}
    ai_client = MockAIClient()

STYLE_PRESETS = {
    "photorealistic": "hyper-realistic, 8k resolution, raw photo, shot on 35mm lens, f/1.8, cinematic lighting, photorealistic textures",
    "cinematic": "cinematic still, 35mm film, anamorphic lens, dramatic moody lighting, panavision, color graded, ultra-detailed",
    "cyberpunk": "neon illuminated, futuristic cyberpunk aesthetic, volumetric smoke, holographic reflections, moody purple and cyan palette",
    "anime": "high quality anime style, studio anime key visual, vibrant colors, detailed line art, expressive, trending on pixiv",
    "oil_painting": "classical oil on canvas, expressive impasto brushstrokes, rich textures, fine art masterpiece, Rembrandt lighting",
    "3d_render": "octane render, unreal engine 5, raytraced reflections, subsurface scattering, 3d digital sculpture, hyper-detailed",
    "none": ""
}

ASPECT_RATIOS = {
    "1:1": (1024, 1024),
    "16:9": (1280, 720),
    "9:16": (720, 1280),
    "4:3": (1024, 768)
}

async def process_image_generation(
    prompt: str,
    negative_prompt: str = "blurry, low quality, distorted, deformed",
    aspect_ratio: str = "1:1",
    style_preset: str = "cinematic",
    enhance_prompt: bool = True,
    steps: int = 25,
    guidance_scale: float = 7.5
) -> Dict[str, Any]:
    start_time = time.time()

    width, height = ASPECT_RATIOS.get(aspect_ratio, (1024, 1024))
    style_suffix = STYLE_PRESETS.get(style_preset, "")

    full_prompt = prompt
    if style_suffix:
        full_prompt = f"{prompt}, {style_suffix}"

    # Prompt enhancement via local Ollama
    enhanced_prompt = full_prompt
    if enhance_prompt:
        try:
            enrich_system = "You are a prompt engineering specialist for Stable Diffusion. Expand the user's concept into a vivid visual description with lighting, camera angle, and textures. Keep it under 60 words."
            enriched = await ai_client.generate_text(
                prompt=f"Enhance this image prompt for 8k generation: '{prompt}'",
                system_prompt=enrich_system
            )
            if enriched and not enriched.startswith("[Xennials"):
                enhanced_prompt = f"{enriched}, {style_suffix}".strip(", ")
        except Exception:
            pass

    # Generate Image via local diffusers or ComfyUI
    result = await ai_client.generate_image(
        prompt=enhanced_prompt,
        negative_prompt=negative_prompt,
        width=width,
        height=height,
        steps=steps,
        guidance_scale=guidance_scale
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "image_url": result.get("image_url"),
        "original_prompt": prompt,
        "enhanced_prompt": enhanced_prompt,
        "dimensions": {"width": width, "height": height},
        "style_preset": style_preset,
        "aspect_ratio": aspect_ratio,
        "steps": steps,
        "guidance_scale": guidance_scale,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_ai")
    }
