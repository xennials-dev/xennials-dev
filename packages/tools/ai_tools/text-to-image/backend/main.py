from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Literal
from services import process_image_generation

app = FastAPI(
    title="Xennials Text to Image Engine",
    description="Privacy-first, local text-to-image generation service.",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateImageRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=1000, description="The image prompt")
    negative_prompt: Optional[str] = Field("blurry, low quality, distorted, watermark", description="Negative prompt")
    aspect_ratio: Literal["1:1", "16:9", "9:16", "4:3"] = Field("1:1", description="Target aspect ratio")
    style_preset: Literal["photorealistic", "cinematic", "cyberpunk", "anime", "oil_painting", "3d_render", "none"] = Field("cinematic", description="Visual aesthetic style")
    enhance_prompt: bool = Field(True, description="Enrich prompt via local Ollama LLM")
    steps: int = Field(25, ge=10, le=50, description="Inference sampling steps")
    guidance_scale: float = Field(7.5, ge=1.0, le=20.0, description="CFG scale")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "text-to-image", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_image(payload: GenerateImageRequest):
    try:
        result = await process_image_generation(
            prompt=payload.prompt,
            negative_prompt=payload.negative_prompt or "",
            aspect_ratio=payload.aspect_ratio,
            style_preset=payload.style_preset,
            enhance_prompt=payload.enhance_prompt,
            steps=payload.steps,
            guidance_scale=payload.guidance_scale
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
