from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal, Optional
from services import process_relaxing_image

app = FastAPI(
    title="Xennials Relaxing Image Generator Engine",
    description="Privacy-first, local calming visuals and meditative ambient landscape generator.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RelaxingImageRequest(BaseModel):
    scene_preset: Literal["zen_garden", "rainy_cabin", "lofi_room", "mountain_lake", "ocean_lagoon", "custom"] = Field("rainy_cabin")
    custom_scene: Optional[str] = Field("", max_length=500)
    color_mood: Literal["warm_golden", "twilight_blue", "soft_pastel", "misty_green"] = Field("warm_golden")
    aspect_ratio: Literal["16:9", "9:16", "1:1"] = Field("16:9")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "relaxing-image", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_relaxing(payload: RelaxingImageRequest):
    try:
        result = await process_relaxing_image(
            scene_preset=payload.scene_preset,
            custom_scene=payload.custom_scene or "",
            color_mood=payload.color_mood,
            aspect_ratio=payload.aspect_ratio
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8016)
