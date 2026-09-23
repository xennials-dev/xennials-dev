from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from services import process_multi_images

app = FastAPI(
    title="Xennials Multi Images to Image Engine",
    description="Privacy-first, multi-reference image composition and style synthesis.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MultiImagesRequest(BaseModel):
    primary_image: str = Field(..., description="Base64 encoded primary base image")
    reference_images: List[str] = Field(default_factory=list, description="List of base64 reference images")
    reference_weights: List[float] = Field(default_factory=list, description="Influence weight per reference image")
    blend_mode: Literal["style_transfer", "subject_swap", "latent_merge"] = Field("style_transfer")
    prompt: str = Field(..., min_length=2, max_length=1000)
    negative_prompt: Optional[str] = Field("distorted, artifacting, bad anatomy, collage border")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "multi-images-to-image", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_multi_images(payload: MultiImagesRequest):
    try:
        result = await process_multi_images(
            primary_image=payload.primary_image,
            reference_images=payload.reference_images,
            reference_weights=payload.reference_weights,
            blend_mode=payload.blend_mode,
            prompt=payload.prompt,
            negative_prompt=payload.negative_prompt or ""
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
