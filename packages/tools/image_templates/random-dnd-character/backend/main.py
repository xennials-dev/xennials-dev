from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import generate_dnd_character

app = FastAPI(title="Random DND Character Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DndCharacterRequest(BaseModel):
    race: Optional[str] = None
    dnd_class: Optional[str] = None

@app.get("/health")
def health():
    return {"status": "healthy", "service": "random-dnd-character-generator", "port": 8044}

@app.post("/api/generate")
def generate(req: DndCharacterRequest):
    return generate_dnd_character(
        race=req.race,
        dnd_class=req.dnd_class
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8044)
