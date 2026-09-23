from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Literal
from services import process_video_generation

app = FastAPI(
    title="Xennials Text to Video Engine",
    description="Privacy-first, local text-to-video motion synthesis service.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateVideoRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=1000, description="Video prompt description")
    negative_prompt: Optional[str] = Field("jittery, distorted, morphing, blurry", description="Negative prompt")
    duration_seconds: int = Field(3, ge=2, le=6, description="Video duration in seconds")
    fps: Literal[16, 24, 30] = Field(24, description="Frames per second")
    aspect_ratio: Literal["16:9", "9:16", "1:1"] = Field("16:9", description="Aspect ratio")
    camera_motion: Literal["zoom_in", "zoom_out", "pan_left", "pan_right", "orbit", "static"] = Field("zoom_in", description="Camera trajectory")
    motion_intensity: float = Field(5.0, ge=1.0, le=10.0, description="Motion dynamics bucket (1-10)")
    enhance_prompt: bool = Field(True, description="Enrich prompt via local Ollama LLM")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "text-to-video", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_video(payload: GenerateVideoRequest):
    try:
        result = await process_video_generation(
            prompt=payload.prompt,
            negative_prompt=payload.negative_prompt or "",
            duration_seconds=payload.duration_seconds,
            fps=payload.fps,
            aspect_ratio=payload.aspect_ratio,
            camera_motion=payload.camera_motion,
            motion_intensity=payload.motion_intensity,
            enhance_prompt=payload.enhance_prompt
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
