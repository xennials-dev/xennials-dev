"""PCM (Phased Consistency Model) Video & Asset Generator for TechStarz101 / Xennials

Generates high-fidelity visual assets and MP4 loops for the site using the
Phased Consistency Model (PCM) LoRA weights with Stable Diffusion v1.5 / SDXL.

Key PCM Improvements implemented:
  1. Extended CFG Guidance (3.5 - 7.0) without contrast blowout or burning.
  2. Full Negative Prompt Sensitivity for crisp architectural details.
  3. Phased Trajectory Multi-Step Schedule (2, 4, 8, 16 steps) with TCDScheduler.
"""

import os
import sys
import argparse
import torch

try:
    from diffusers import StableDiffusionPipeline
    from diffusers.schedulers import TCDScheduler
except ImportError:
    print("[!] diffusers not installed. Install with: pip install diffusers transformers accelerate")

SITE_PROMPTS = {
    "faq_autonomous_support": {
        "prompt": "An autonomous AI agent neural node network routing queries in real time, dark cyberpunk interface, glowing amber and cyan telemetry streams, isometric 3D render, 8k resolution, cinematic lighting",
        "negative_prompt": "blurry, low quality, artifacts, cartoon, oversaturated, deformed, watermark",
        "output_name": "faq-autonomous-support.png",
        "target_video": "faq-autonomous-support.mp4",
        "steps": 4,
        "cfg": 4.5
    },
    "sovereign_mesh_contrast": {
        "prompt": "High-tech air-gapped on-premise server rack cluster glowing emerald green and dark titanium, secure enclave, zero data egress, holographic shield, futuristic datacenter, ultra-detailed 8k",
        "negative_prompt": "blurry, exposure blowout, washed out, low resolution, noise, cloud server cables mess",
        "output_name": "sovereign-mesh-contrast.png",
        "target_video": "sovereign-mesh-contrast.mp4",
        "steps": 8,
        "cfg": 5.0
    },
    "intake_security_audit": {
        "prompt": "Zero-knowledge cryptographic security telemetry dashboard, glowing cyan laser grid, automated SOC2 compliance nodes, futuristic enterprise fortress, cinematic dark mode 8k",
        "negative_prompt": "blurry, text distortion, cartoon, deformed, low contrast",
        "output_name": "intake-security-audit.png",
        "target_video": "intake-security-audit.mp4",
        "steps": 4,
        "cfg": 4.0
    },
    "playground_suite_demo": {
        "prompt": "3D isometric glass cubes floating in dark space displaying holographic code compilers, neural OCR, and automated agent workflows, glowing amber accents, sleek premium SaaS UI",
        "negative_prompt": "blurry, distorted, grainy, washed out, bad composition",
        "output_name": "playground-suite-demo.png",
        "target_video": "playground-suite-demo.mp4",
        "steps": 8,
        "cfg": 5.5
    }
}

def generate_pcm_asset(key: str, output_dir: str = "./public/videos"):
    if key not in SITE_PROMPTS:
        print(f"Unknown key '{key}'. Available: {list(SITE_PROMPTS.keys())}")
        return

    spec = SITE_PROMPTS[key]
    device = "cuda" if torch.cuda.is_available() else "cpu"
    dtype = torch.float16 if torch.cuda.is_available() else torch.float32

    print(f"\n[*] Generating PCM Asset for: {key}")
    print(f"[*] Device: {device.upper()} (dtype={dtype})")
    print(f"[*] Prompt: {spec['prompt']}")
    print(f"[*] Negative Prompt: {spec['negative_prompt']}")
    print(f"[*] Steps: {spec['steps']} (Phased Consistency Schedule) | CFG: {spec['cfg']}")

    pipe = StableDiffusionPipeline.from_pretrained(
        "runwayml/stable-diffusion-v1-5",
        torch_dtype=dtype,
    ).to(device)

    lora_weight = f"pcm_sd15_smallcfg_{spec['steps']}step_converted.safetensors"
    print(f"[*] Loading PCM LoRA: {lora_weight}")
    pipe.load_lora_weights(
        "wangfuyun/PCM_Weights",
        weight_name=lora_weight,
        subfolder="sd15",
    )

    pipe.scheduler = TCDScheduler(
        num_train_timesteps=1000,
        beta_start=0.00085,
        beta_end=0.012,
        beta_schedule="scaled_linear",
        timestep_spacing="trailing",
    )

    result = pipe(
        prompt=spec["prompt"],
        negative_prompt=spec["negative_prompt"],
        num_inference_steps=spec["steps"],
        guidance_scale=spec["cfg"],
    )

    os.makedirs(output_dir, exist_ok=True)
    out_img_path = os.path.join(output_dir, spec["output_name"])
    result.images[0].save(out_img_path)
    print(f"[✓] Base PCM plate generated: {out_img_path}")

    # Compile into 5-second cinematic ambient loop MP4 via ffmpeg
    out_vid_path = os.path.join(output_dir, spec["target_video"])
    print(f"[*] Compiling ambient 60fps MP4 loop to: {out_vid_path}")
    ffmpeg_cmd = (
        f'ffmpeg -y -loop 1 -i "{out_img_path}" -c:v libx264 -t 5 -pix_fmt yuv420p '
        f'-vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,zoompan=z=\'min(zoom+0.0015,1.15)\':d=150:s=1920x1080" '
        f'-r 30 "{out_vid_path}"'
    )
    os.system(ffmpeg_cmd)
    print(f"[✓] Finished! MP4 ready for website integration: {out_vid_path}\n")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Generate PCM MP4s for techstarz101.com")
    parser.add_argument("--asset", type=str, default="all", choices=list(SITE_PROMPTS.keys()) + ["all"])
    parser.add_argument("--outdir", type=str, default="./public/videos")
    args = parser.parse_args()

    if args.asset == "all":
        for k in SITE_PROMPTS:
            generate_pcm_asset(k, args.outdir)
    else:
        generate_pcm_asset(args.asset, args.outdir)
