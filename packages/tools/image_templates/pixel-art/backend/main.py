from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_pixel_art

app = FastAPI(
    title="Xennials Pixel Art Generator Engine",
    description="Privacy-first, local retro 8-bit, 16-bit, and isometric pixel art synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PixelArtRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Pixel art scene or character concept")
    bit_depth: Literal["8bit_nes", "gameboy_green", "16bit_snes", "32bit_arcade", "isometric_city"] = Field("16bit_snes")
    category: Literal["scene", "character_sprite", "item_icon", "avatar"] = Field("scene")
    pixel_scale: Literal[1, 4, 8, 16] = Field(8)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "pixel-art", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_pixel(payload: PixelArtRequest):
    try:
        result = await process_pixel_art(
            prompt=payload.prompt,
            bit_depth=payload.bit_depth,
            category=payload.category,
            pixel_scale=payload.pixel_scale
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8017)
