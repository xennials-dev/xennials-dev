from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal, Optional
from services import process_pet_portrait

app = FastAPI(
    title="Xennials Pet Portrait Engine",
    description="Privacy-first, local pet portrait transformation and regal staging.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PetPortraitRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded pet photo")
    theme: Literal["royal_renaissance", "cyberpunk_scout", "pixar_3d", "astronaut", "oil_canvas"] = Field("royal_renaissance")
    pet_name: Optional[str] = Field("", max_length=50)
    strength: float = Field(0.75, ge=0.4, le=0.95)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "pet-portrait", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_pet_portrait(payload: PetPortraitRequest):
    try:
        result = await process_pet_portrait(
            image_base64=payload.image,
            theme=payload.theme,
            pet_name=payload.pet_name or "",
            strength=payload.strength
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8010)
