from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import generate_clip_art

app = FastAPI(title="Clip Art Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ClipArtRequest(BaseModel):
    subject: str = "Cute Coffee Cup"
    category: str = "objects"
    outline_weight: str = "bold"
    color_palette: str = "vibrant"
    bg_transparent: bool = True

@app.get("/health")
def health():
    return {"status": "healthy", "service": "clip-art-generator", "port": 8033}

@app.post("/api/generate")
def generate(req: ClipArtRequest):
    return generate_clip_art(
        subject=req.subject,
        category=req.category,
        outline_weight=req.outline_weight,
        color_palette=req.color_palette,
        bg_transparent=req.bg_transparent
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8033)
