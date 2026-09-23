from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import invert_image_processor

app = FastAPI(title="Image Invert API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InvertRequest(BaseModel):
    image_b64: Optional[str] = None
    mode: str = "rgb_negative"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-invert", "port": 8045}

@app.post("/api/invert")
def invert_image(req: InvertRequest):
    return invert_image_processor(
        image_b64=req.image_b64,
        mode=req.mode
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8045)
