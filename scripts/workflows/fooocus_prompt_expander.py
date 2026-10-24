#!/usr/bin/env python3
"""
Fooocus Cinematic Prompt Expander & Image Prompt Weight Calculator
Open-source replacement for Midjourney style engines (lllyasviel/Fooocus - GPL-3.0).
Provides automatic positive/negative expansion and multi-modal image prompt fusion.
"""

import os
import sys
import json
from typing import Dict, Any, List, Optional

STYLES_PRESETS = {
    "cinematic_lifestyle": {
        "positive_suffix": "cinematic lighting, 35mm photograph, depth of field, sharp focus, 8k resolution, elegant, authentic materials, warm sunlight",
        "negative_suffix": "deformed, distorted, disfigured, poorly drawn, bad anatomy, wrong anatomy, extra limb, missing limb, floating limbs, mutated hands, blur, out of focus, low quality, watermark, logo"
    },
    "cyberpunk_tech": {
        "positive_suffix": "neon rim lighting, volumetric fog, octane render, intricate mechanical details, cinematic color grading, blade runner aesthetic",
        "negative_suffix": "cartoon, 3d render, clay, oversaturated, amateurish, plastic skin"
    },
    "studio_commercial": {
        "positive_suffix": "commercial studio lighting, clean white gradient backdrop, sharp edge highlights, advertising catalog standard, Phase One IQ4 150MP capture",
        "negative_suffix": "shadows, blemishes, noise, grain, low contrast, washed out"
    }
}

class FooocusPromptExpander:
    def __init__(self, default_style: str = "cinematic_lifestyle"):
        self.default_style = default_style

    def expand_prompt(self, base_prompt: str, style_name: Optional[str] = None) -> Dict[str, str]:
        style = STYLES_PRESETS.get(style_name or self.default_style, STYLES_PRESETS["cinematic_lifestyle"])
        
        expanded_positive = f"{base_prompt}, {style['positive_suffix']}"
        expanded_negative = style['negative_suffix']

        return {
            "original_prompt": base_prompt,
            "style_applied": style_name or self.default_style,
            "expanded_positive": expanded_positive,
            "expanded_negative": expanded_negative
        }

    def calculate_image_prompts(self, reference_images: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Calculates Fooocus Image Prompt control weights:
        - ImagePrompt (General aesthetic guidance, default weight: 0.5)
        - FaceSwap (Preserves face identity, default weight: 0.9)
        - CPDS (Contrast, Pose, Depth, Shape, default weight: 0.6)
        - PyraCanny (Edge preservation, default weight: 0.5)
        """
        processed = []
        for img in reference_images:
            mode = img.get("mode", "ImagePrompt")
            weight = 0.9 if mode == "FaceSwap" else 0.6 if mode == "CPDS" else 0.5
            stop_at = 0.95 if mode == "FaceSwap" else 0.8
            processed.append({
                "image_path": img.get("path"),
                "control_mode": mode,
                "weight": weight,
                "stop_at": stop_at
            })
        return processed

def main():
    print("==================================================================")
    print("     Fooocus Cinematic Prompt & Image Prompt Weight Engine        ")
    print("==================================================================")
    expander = FooocusPromptExpander()
    
    prompt = "executive founder standing in modern glass office overlooking skyline"
    expanded = expander.expand_prompt(prompt, "cinematic_lifestyle")
    
    image_prompts = expander.calculate_image_prompts([
        {"path": "assets/founder_portrait.jpg", "mode": "FaceSwap"},
        {"path": "assets/office_layout.jpg", "mode": "CPDS"}
    ])
    
    result = {
        "prompt_pack": expanded,
        "image_prompt_layers": image_prompts,
        "engine": "Fooocus-v2.5 (GPL-3.0)"
    }
    
    print("\n--- EXPANDED FOOOCUS PAYLOAD ---")
    print(json.dumps(result, indent=2))

if __name__ == "__main__":
    main()
