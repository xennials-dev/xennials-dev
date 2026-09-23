from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_fashion_sketch

app = FastAPI(
    title="Xennials Fashion Sketch & Croquis Generator Engine",
    description="Privacy-first, local haute couture runway sketches & technical outfit synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FashionSketchRequest(BaseModel):
    outfit_concept: str = Field(..., min_length=2, max_length=500, description="Garment silhouette, fabric and aesthetic details")
    silhouette: Literal["haute_couture", "cyber_techwear", "tailored_suit", "boho_streetwear", "avant_garde"] = Field("haute_couture")
    medium: Literal["watercolor_wash", "copic_marker", "pencil_croquis"] = Field("watercolor_wash")
    palette: Literal["obsidian_noir", "royal_emerald", "champagne_gold", "iridescent_silver"] = Field("champagne_gold")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "fashion-sketch", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_croquis(payload: FashionSketchRequest):
    try:
        result = await process_fashion_sketch(
            outfit_concept=payload.outfit_concept,
            silhouette=payload.silhouette,
            medium=payload.medium,
            palette=payload.palette
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8030)
