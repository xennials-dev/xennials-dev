from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_hairstyle_change

app = FastAPI(
    title="Xennials Hairstyle Changer Engine",
    description="Privacy-first, local portrait hairstyle and hair color transformation.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HairstyleChangeRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded portrait image")
    hairstyle: Literal["fade", "buzz_cut", "bob", "pixie", "long_wavy", "curls", "braids"] = Field("bob")
    hair_color: Literal["blonde", "black", "brown", "copper", "silver", "pink", "cyan", "original"] = Field("copper")
    strength: float = Field(0.75, ge=0.4, le=0.95)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "hairstyle-changer", "privacy": "local-air-gapped"}

@app.post("/api/change-hair")
async def change_hair(payload: HairstyleChangeRequest):
    try:
        result = await process_hairstyle_change(
            image_base64=payload.image,
            hairstyle=payload.hairstyle,
            hair_color=payload.hair_color,
            strength=payload.strength
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8008)
