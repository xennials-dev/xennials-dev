from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_furry_art

app = FastAPI(title="Furry AI Art Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FurryArtRequest(BaseModel):
    character_name: str = "KAIZEN"
    species: str = "arctic_wolf"
    primary_fur: str = "arctic_wolf"
    expression: str = "confident"
    outfit: str = "cyber_hoodie"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "furry-ai-art-generator", "port": 8043}

@app.post("/api/generate")
def generate(req: FurryArtRequest):
    return generate_furry_art(
        character_name=req.character_name,
        species=req.species,
        primary_fur=req.primary_fur,
        expression=req.expression,
        outfit=req.outfit
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8043)
