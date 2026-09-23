from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_graffiti

app = FastAPI(
    title="Xennials Street-Style Graffiti Generator Engine",
    description="Privacy-first, local urban wildstyle graffiti, bubble throw-up & street art synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GraffitiRequest(BaseModel):
    tag_text: str = Field(..., min_length=1, max_length=50, description="Graffiti word, crew tag or handle")
    style: Literal["wildstyle", "bubble_throwup", "stencil_art", "calligraffiti", "block_burner"] = Field("wildstyle")
    wall_surface: Literal["red_brick", "subway_car", "cracked_concrete", "corrugated_metal"] = Field("red_brick")
    colorway: Literal["miami_vice", "toxic_sludge", "fire_burner", "electric_ice"] = Field("miami_vice")
    has_drips: bool = Field(True)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "graffiti-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_graffiti(payload: GraffitiRequest):
    try:
        result = await process_graffiti(
            tag_text=payload.tag_text,
            style=payload.style,
            wall_surface=payload.wall_surface,
            colorway=payload.colorway,
            has_drips=payload.has_drips
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8027)
