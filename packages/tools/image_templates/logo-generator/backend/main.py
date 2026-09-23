from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_logo

app = FastAPI(
    title="Xennials Brand Logo Generator Engine",
    description="Privacy-first, local corporate, tech startup & luxury brand logo synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LogoRequest(BaseModel):
    brand_name: str = Field(..., min_length=2, max_length=100, description="Company or product name")
    industry_concept: str = Field(..., min_length=2, max_length=300, description="Industry sector and core visual motif")
    style: Literal["minimal_geometric", "tech_network", "luxury_monogram", "dynamic_mascot", "golden_ratio"] = Field("minimal_geometric")
    palette: Literal["silicon_cyan", "cyber_neon", "luxury_gold", "eco_emerald"] = Field("silicon_cyan")
    has_tagline: bool = Field(True)
    tagline: str = Field("INNOVATION ACCELERATED", max_length=100)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "logo-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_logo_concept(payload: LogoRequest):
    try:
        result = await process_logo(
            brand_name=payload.brand_name,
            industry_concept=payload.industry_concept,
            style=payload.style,
            palette=payload.palette,
            has_tagline=payload.has_tagline,
            tagline=payload.tagline
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8024)
