from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_cyberpunk_fashion

app = FastAPI(
    title="Xennials Cyberpunk Fashion & Techwear Generator Engine",
    description="Privacy-first, local cyberpunk street couture, futuristic techwear & neon apparel synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CyberpunkFashionRequest(BaseModel):
    outfit_concept: str = Field(..., min_length=2, max_length=500, description="Techwear clothing, harness, visor and aesthetic description")
    archetype: Literal["netrunner_trench", "street_samurai", "holographic_idol", "ripperdoc_tech"] = Field("netrunner_trench")
    neon_trim: Literal["plasma_cyan", "acid_yellow", "magenta_glitch", "ultraviolet"] = Field("plasma_cyan")
    atmosphere: Literal["rainy_neotokyo", "night_city_alley", "blade_runner_smog"] = Field("rainy_neotokyo")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "cyberpunk-fashion", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_cyber_fashion(payload: CyberpunkFashionRequest):
    try:
        result = await process_cyberpunk_fashion(
            outfit_concept=payload.outfit_concept,
            archetype=payload.archetype,
            neon_trim=payload.neon_trim,
            atmosphere=payload.atmosphere
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8032)
