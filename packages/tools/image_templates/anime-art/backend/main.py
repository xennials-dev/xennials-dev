from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_anime_art

app = FastAPI(title="Anime Art Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnimeArtRequest(BaseModel):
    prompt: str = "Cyber Shonen Hero with Glowing Eyes"
    era: str = "shonen"
    character_type: str = "protagonist"
    lighting_vfx: str = "cinematic_sunbeam"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "anime-art-generator", "port": 8036}

@app.post("/api/generate")
def generate(req: AnimeArtRequest):
    return generate_anime_art(
        prompt=req.prompt,
        era=req.era,
        character_type=req.character_type,
        lighting_vfx=req.lighting_vfx
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8036)
