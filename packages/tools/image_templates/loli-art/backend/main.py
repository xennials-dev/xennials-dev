from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_loli_art

app = FastAPI(
    title="Xennials Cute Anime Art Generator Engine",
    description="Privacy-first, local moe anime illustration and character synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnimeArtRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Anime character concept or scene")
    archetype: Literal["magical_girl", "neko_maid", "school_slice_of_life", "fantasy_mage"] = Field("magical_girl")
    hair_style: Literal["sakura_pink", "electric_cyan", "golden_honey", "lavender_violet"] = Field("sakura_pink")
    expression: Literal["sparkle_smile", "shy_blush", "playful_wink", "cute_pout"] = Field("sparkle_smile")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "loli-art", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_anime(payload: AnimeArtRequest):
    try:
        result = await process_loli_art(
            prompt=payload.prompt,
            archetype=payload.archetype,
            hair_style=payload.hair_style,
            expression=payload.expression
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8023)
