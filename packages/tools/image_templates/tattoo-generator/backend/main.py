from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_tattoo_generation

app = FastAPI(
    title="Xennials AI Tattoo Generator Engine",
    description="Privacy-first, local tattoo flash art and thermal stencil synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TattooRequest(BaseModel):
    concept: str = Field(..., min_length=2, max_length=500, description="Tattoo concept description")
    tattoo_style: Literal["fine_line", "traditional", "irezumi", "blackwork_dotwork", "neo_traditional", "biomechanical"] = Field("blackwork_dotwork")
    body_placement: Literal["forearm", "chest", "shoulder", "back_spine", "thigh"] = Field("forearm")
    stencil_mode: bool = Field(False, description="Generate high-contrast line stencil for tattoo thermal printer")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "tattoo-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_tattoo(payload: TattooRequest):
    try:
        result = await process_tattoo_generation(
            concept=payload.concept,
            tattoo_style=payload.tattoo_style,
            body_placement=payload.body_placement,
            stencil_mode=payload.stencil_mode
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8014)
