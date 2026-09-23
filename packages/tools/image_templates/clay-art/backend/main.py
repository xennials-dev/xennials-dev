from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_clay_art

app = FastAPI(title="Clay Art Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ClayArtRequest(BaseModel):
    character: str = "Playful Bear Cub"
    clay_type: str = "plasticine"
    gloss_level: str = "satin"
    primary_color: str = "terracotta"
    mood: str = "cheerful"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "clay-art-generator", "port": 8034}

@app.post("/api/generate")
def generate(req: ClayArtRequest):
    return generate_clay_art(
        character=req.character,
        clay_type=req.clay_type,
        gloss_level=req.gloss_level,
        primary_color=req.primary_color,
        mood=req.mood
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8034)
