from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_fantasy_map

app = FastAPI(
    title="Xennials Fantasy Map Generator Engine",
    description="Privacy-first, local antique fantasy cartography, overland world & D&D battle map synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FantasyMapRequest(BaseModel):
    realm_name: str = Field(..., min_length=2, max_length=100, description="Name of the kingdom, continent or realm")
    geographic_lore: str = Field(..., min_length=2, max_length=500, description="Description of mountain ranges, oceans, rivers and cities")
    style: Literal["tolkien_parchment", "dnd_regional", "nautical_chart", "grimdark_war"] = Field("tolkien_parchment")
    palette: Literal["aged_sepia", "dnd_color", "ocean_maritime"] = Field("aged_sepia")
    has_compass_rose: bool = Field(True)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "fantasy-map", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_map(payload: FantasyMapRequest):
    try:
        result = await process_fantasy_map(
            realm_name=payload.realm_name,
            geographic_lore=payload.geographic_lore,
            style=payload.style,
            palette=payload.palette,
            has_compass_rose=payload.has_compass_rose
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8031)
