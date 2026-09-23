from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import hsl_image_processor

app = FastAPI(title="Image HSL API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HslRequest(BaseModel):
    image_b64: Optional[str] = None
    hue: int = 0
    saturation: float = 1.0
    lightness: float = 1.0

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-hsl", "port": 8052}

@app.post("/api/hsl")
def adjust_hsl(req: HslRequest):
    return hsl_image_processor(
        image_b64=req.image_b64,
        hue=req.hue,
        saturation=req.saturation,
        lightness=req.lightness
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8052)
