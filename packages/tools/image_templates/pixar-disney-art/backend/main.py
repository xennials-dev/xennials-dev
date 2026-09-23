from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_pixar_disney_art

app = FastAPI(
    title="Xennials Pixar Disney Art Generator Engine",
    description="Privacy-first, local 3D animation, Disney renaissance & Pixar-style artwork synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PixarDisneyRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Character or scene description")
    style: Literal["pixar_3d", "disney_renaissance", "cute_creature", "storybook_princess"] = Field("pixar_3d")
    lighting: Literal["studio_rim", "golden_sunset", "bioluminescent", "morning_sunshine"] = Field("studio_rim")
    camera_angle: Literal["close_up", "medium_shot", "cinematic_wide"] = Field("close_up")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "pixar-disney-art", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_artwork(payload: PixarDisneyRequest):
    try:
        result = await process_pixar_disney_art(
            prompt=payload.prompt,
            style=payload.style,
            lighting=payload.lighting,
            camera_angle=payload.camera_angle
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8018)
