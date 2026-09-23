from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal, Optional
from services import process_zodiac_card

app = FastAPI(
    title="Xennials Zodiac Card Generator Engine",
    description="Privacy-first, local astrological tarot and zodiac card synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ZodiacCardRequest(BaseModel):
    zodiac_sign: Literal["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"] = Field("leo")
    card_style: Literal["gold_art_nouveau", "celestial_nebula", "sacred_geometry", "vintage_woodcut", "cyberpunk_constellation"] = Field("gold_art_nouveau")
    card_title: Optional[str] = Field("", max_length=60)
    aspect_ratio: Literal["2:3", "1:1", "9:16"] = Field("2:3")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "zodiac-card", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_zodiac_card(payload: ZodiacCardRequest):
    try:
        result = await process_zodiac_card(
            zodiac_sign=payload.zodiac_sign,
            card_style=payload.card_style,
            card_title=payload.card_title or "",
            aspect_ratio=payload.aspect_ratio
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8013)
