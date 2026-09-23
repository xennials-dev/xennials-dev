from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_game_asset

app = FastAPI(
    title="Xennials Game Assets Generator Engine",
    description="Privacy-first, local game-ready 2D/3D props, weapons, potions & icon synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GameAssetRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Game item, prop or texture description")
    asset_type: Literal["mythic_weapon", "alchemy_potion", "treasure_chest", "scifi_crate", "spell_icon"] = Field("mythic_weapon")
    art_style: Literal["stylized_handpainted", "gothic_medieval", "low_poly", "scifi_hardsurface"] = Field("stylized_handpainted")
    projection: Literal["isometric", "front_ortho", "perspective_3_4"] = Field("perspective_3_4")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "game-assets", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_asset(payload: GameAssetRequest):
    try:
        result = await process_game_asset(
            prompt=payload.prompt,
            asset_type=payload.asset_type,
            art_style=payload.art_style,
            projection=payload.projection
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8028)
