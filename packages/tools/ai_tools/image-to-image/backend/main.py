from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Literal
from services import process_image_to_image

app = FastAPI(
    title="Xennials Image to Image Engine",
    description="Privacy-first, local image-to-image synthesis and style transfer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ImageToImageRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded source image")
    prompt: str = Field(..., min_length=2, max_length=1000, description="Transformation description")
    negative_prompt: Optional[str] = Field("blurry, low quality, distorted", description="Negative prompt")
    strength: float = Field(0.75, ge=0.1, le=1.0, description="Denoising strength (0.1 = subtle, 0.95 = overhaul)")
    style_preset: Literal["photorealistic", "cyberpunk", "watercolor", "anime", "clay", "pixel_art", "oil_painting", "none"] = Field("cyberpunk", description="Target style aesthetic")
    enhance_prompt: bool = Field(True, description="Enrich prompt via local Ollama LLM")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "image-to-image", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_image_to_image(payload: ImageToImageRequest):
    try:
        result = await process_image_to_image(
            image_base64=payload.image,
            prompt=payload.prompt,
            negative_prompt=payload.negative_prompt or "",
            strength=payload.strength,
            style_preset=payload.style_preset,
            enhance_prompt=payload.enhance_prompt
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
