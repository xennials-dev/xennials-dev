from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import blur_image_processor

app = FastAPI(title="Image Blur API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BlurRequest(BaseModel):
    image_b64: Optional[str] = None
    blur_type: str = "gaussian"
    radius: int = 10

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-blur", "port": 8049}

@app.post("/api/blur")
def blur_image(req: BlurRequest):
    return blur_image_processor(
        image_b64=req.image_b64,
        blur_type=req.blur_type,
        radius=req.radius
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8049)
