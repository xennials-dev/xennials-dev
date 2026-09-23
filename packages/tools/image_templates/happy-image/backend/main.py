from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_happy_image

app = FastAPI(
    title="Xennials Happy Image Generator Engine",
    description="Privacy-first, local cheerful, vibrant and mood-uplifting visual synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HappyImageRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Happy scene, character, or uplifting idea")
    mood: Literal["pure_joy", "celebration", "cozy_comfort", "nature_serenity", "playful_friendship"] = Field("pure_joy")
    palette: Literal["golden_sunshine", "rainbow_pastel", "emerald_spring", "coral_sunrise"] = Field("golden_sunshine")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "happy-image", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_happy(payload: HappyImageRequest):
    try:
        result = await process_happy_image(
            prompt=payload.prompt,
            mood=payload.mood,
            palette=payload.palette
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8026)
