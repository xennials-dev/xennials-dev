from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_anime_portrait

app = FastAPI(
    title="Xennials Anime Portrait Generator Engine",
    description="Privacy-first, local anime and manga avatar portrait synthesis.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnimePortraitRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded selfie portrait")
    anime_style: Literal["ghibli", "shinkai", "shonen", "retro_90s", "edgerunner", "chibi"] = Field("ghibli")
    expression: Literal["confident", "happy", "serene", "determined"] = Field("confident")
    strength: float = Field(0.75, ge=0.4, le=0.95)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "anime-portrait", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_anime_portrait(payload: AnimePortraitRequest):
    try:
        result = await process_anime_portrait(
            image_base64=payload.image,
            anime_style=payload.anime_style,
            expression=payload.expression,
            strength=payload.strength
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8012)
