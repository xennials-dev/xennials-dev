from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Literal
from services import process_image_to_video

app = FastAPI(
    title="Xennials Image to Video Engine",
    description="Privacy-first, local image animation and video synthesis service.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ImageToVideoRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded initial source image")
    prompt: Optional[str] = Field("Animate with smooth cinematic motion", description="Motion context")
    motion_bucket_id: int = Field(127, ge=1, le=255, description="Motion magnitude bucket (1-255)")
    fps: Literal[12, 24] = Field(24, description="Target frame rate")
    camera_motion: Literal["zoom_in", "pan_right", "pan_left", "fluid_ambient"] = Field("zoom_in")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "image-to-video", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_image_to_video(payload: ImageToVideoRequest):
    try:
        result = await process_image_to_video(
            image_base64=payload.image,
            prompt=payload.prompt or "Animate with smooth cinematic motion",
            motion_bucket_id=payload.motion_bucket_id,
            fps=payload.fps,
            camera_motion=payload.camera_motion
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8004)
