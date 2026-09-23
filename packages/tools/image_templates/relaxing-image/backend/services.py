import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def generate_image(self, prompt, **kwargs):
            return {"success": True, "image_url": "", "prompt": prompt}
    ai_client = MockAIClient()

SCENE_PROMPTS = {
    "zen_garden": "peaceful Kyoto Japanese Zen rock garden, perfectly raked concentric gravel circles, serene moss-covered stepping stones, bamboo shishi-odoshi water fountain, blooming cherry petals",
    "rainy_cabin": "cozy wooden cabin window looking out onto misty alpine pine forest, gentle rain droplets glistening on the glass, steaming ceramic mug on warm oak sill, soft ambient fireplace glow",
    "lofi_room": "warm aesthetically pleasing lofi chill bedroom interior, golden sunset light streaming through sheer curtains, thriving potted Monstera plants, vintage vinyl turntable, soft cozy duvet",
    "mountain_lake": "crystal clear mirror-like alpine lake at peaceful dawn, surrounded by majestic snow-dusted mountains, soft lilac and blush morning mist hovering on water surface, quiet serenity",
    "ocean_lagoon": "calm secluded tropical coral lagoon, pristine transparent turquoise water with gentle rippling light caustics, soft white sand bed, peaceful ocean breeze",
    "custom": "calm peaceful visual sanctuary"
}

MOOD_PROMPTS = {
    "warm_golden": "bathed in ultra-soft warm 2700k golden hour sunset glow, gentle amber diffusion, soothing comfort",
    "twilight_blue": "peaceful dusk twilight, soothing deep navy and cool indigo ambient light, quiet tranquil evening",
    "soft_pastel": "gentle dreamy pastel tones, subtle peach, lavender, and mint color palette, ethereal tranquility",
    "misty_green": "soothing eucalyptus and forest jade green tones, natural morning dew, refreshing organic calmness"
}

ASPECT_MAP = {
    "16:9": (1280, 720),
    "9:16": (720, 1280),
    "1:1": (1024, 1024)
}

async def process_relaxing_image(
    scene_preset: str = "rainy_cabin",
    custom_scene: str = "",
    color_mood: str = "warm_golden",
    aspect_ratio: str = "16:9"
) -> Dict[str, Any]:
    start_time = time.time()

    scene_desc = custom_scene if (scene_preset == "custom" and custom_scene) else SCENE_PROMPTS.get(scene_preset, "calming visual scene")
    mood_desc = MOOD_PROMPTS.get(color_mood, "soothing serene lighting")
    width, height = ASPECT_MAP.get(aspect_ratio, (1280, 720))

    prompt = f"Calming relaxing scene of {scene_desc}, {mood_desc}, therapeutic visual peace, award-winning photography, 8k resolution, serene atmosphere"

    result = await ai_client.generate_image(
        prompt=prompt,
        width=width,
        height=height
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "image_url": result.get("image_url"),
        "scene_preset": scene_preset,
        "color_mood": color_mood,
        "aspect_ratio": aspect_ratio,
        "dimensions": {"width": width, "height": height},
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_diffusers_calm")
    }
