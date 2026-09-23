from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import grayscale_image_processor

app = FastAPI(title="Image Grayscale API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GrayscaleRequest(BaseModel):
    image_b64: Optional[str] = None
    preset: str = "standard"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-grayscale", "port": 8046}

@app.post("/api/grayscale")
def convert_grayscale(req: GrayscaleRequest):
    return grayscale_image_processor(
        image_b64=req.image_b64,
        preset=req.preset
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8046)
