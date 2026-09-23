from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal, Optional
from services import process_tarot_card

app = FastAPI(
    title="Xennials Tarot Card Generator Engine",
    description="Privacy-first, local Major & Minor Arcana tarot synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TarotCardRequest(BaseModel):
    arcana_card: Literal[
        "the_fool", "the_magician", "the_high_priestess", "the_empress", "the_emperor",
        "the_lovers", "the_chariot", "strength", "the_hermit", "wheel_of_fortune",
        "death", "the_tower", "the_star", "the_moon", "the_sun", "the_world", "custom"
    ] = Field("the_moon")
    custom_prompt: Optional[str] = Field("", max_length=500)
    tarot_style: Literal["rider_waite", "gothic_occult", "golden_dawn", "cyberpunk_tarot", "minimalist_sacred"] = Field("golden_dawn")
    card_state: Literal["upright", "reversed"] = Field("upright")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "tarot-card", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_tarot(payload: TarotCardRequest):
    try:
        result = await process_tarot_card(
            arcana_card=payload.arcana_card,
            custom_prompt=payload.custom_prompt or "",
            tarot_style=payload.tarot_style,
            card_state=payload.card_state
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8015)
