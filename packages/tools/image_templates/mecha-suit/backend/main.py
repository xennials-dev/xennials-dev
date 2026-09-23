from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_mecha_suit

app = FastAPI(
    title="Xennials Mecha Suit & Armor Design Engine",
    description="Privacy-first, local futuristic robotic exosuit & mecha combat armor synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MechaSuitRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Mecha description and weapon loadout")
    framework: Literal["aerial_striker", "heavy_siege", "stealth_exo", "biomech_eva", "tactical_core"] = Field("aerial_striker")
    energy_core: Literal["plasma_cyan", "fusion_gold", "darkmatter_violet", "crimson_overcharge"] = Field("plasma_cyan")
    finish: Literal["factory_pristine", "battle_weathered", "stealth_matte"] = Field("battle_weathered")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "mecha-suit", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_mecha(payload: MechaSuitRequest):
    try:
        result = await process_mecha_suit(
            prompt=payload.prompt,
            framework=payload.framework,
            energy_core=payload.energy_core,
            finish=payload.finish
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8022)
