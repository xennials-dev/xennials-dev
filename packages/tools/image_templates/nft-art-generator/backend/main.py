from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_nft_art

app = FastAPI(
    title="Xennials NFT Collectible Art Generator Engine",
    description="Privacy-first, local generative NFT artwork synthesizer with ERC-721 metadata output.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NFTArtRequest(BaseModel):
    concept: str = Field(..., min_length=2, max_length=500, description="NFT character or avatar concept")
    archetype: Literal["cyber_samurai", "bored_ape", "pixel_punks", "cosmic_astronaut", "mecha_diorama"] = Field("cyber_samurai")
    collection_name: str = Field("Genesis Xennials Club", max_length=100)
    forced_rarity: Literal["auto", "Common", "Rare", "Epic", "Legendary", "Mythic"] = Field("auto")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "nft-art-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_nft(payload: NFTArtRequest):
    try:
        result = await process_nft_art(
            concept=payload.concept,
            archetype=payload.archetype,
            collection_name=payload.collection_name,
            forced_rarity=payload.forced_rarity
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8020)
