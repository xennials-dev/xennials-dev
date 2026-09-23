from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from services import blur_faces_processor

app = FastAPI(title="Face Blur API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FaceBlurRequest(BaseModel):
    image_b64: Optional[str] = None
    blur_mode: str = "gaussian"
    blur_strength: int = 15
    boxes: Optional[List[List[int]]] = None

@app.get("/health")
def health():
    return {"status": "healthy", "service": "face-blur", "port": 8050}

@app.post("/api/blur-face")
def blur_face(req: FaceBlurRequest):
    return blur_faces_processor(
        image_b64=req.image_b64,
        blur_mode=req.blur_mode,
        blur_strength=req.blur_strength,
        boxes=req.boxes
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8050)
