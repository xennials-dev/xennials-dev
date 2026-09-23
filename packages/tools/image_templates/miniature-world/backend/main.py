from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_miniature_world

app = FastAPI(
    title="Xennials Miniature World & Diorama Engine",
    description="Privacy-first, local tilt-shift fantasy diorama & floating island synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MiniatureWorldRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Miniature world description")
    biome: Literal["floating_island", "glass_terrarium", "medieval_keep", "cyber_microblock", "fairy_bonsai"] = Field("floating_island")
    atmosphere: Literal["fireflies_twilight", "sunbeam_morning", "bioluminescent_cave", "autumn_crisp"] = Field("fireflies_twilight")
    tilt_shift_blur: bool = Field(True)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "miniature-world", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_diorama(payload: MiniatureWorldRequest):
    try:
        result = await process_miniature_world(
            prompt=payload.prompt,
            biome=payload.biome,
            atmosphere=payload.atmosphere,
            tilt_shift_blur=payload.tilt_shift_blur
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8021)
