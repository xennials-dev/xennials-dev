from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import flip_image_processor

app = FastAPI(title="Image Flip API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FlipRequest(BaseModel):
    image_b64: Optional[str] = None
    flip_h: bool = True
    flip_v: bool = False
    rotate_deg: int = 0

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-flip", "port": 8048}

@app.post("/api/flip")
def flip_image(req: FlipRequest):
    return flip_image_processor(
        image_b64=req.image_b64,
        flip_h=req.flip_h,
        flip_v=req.flip_v,
        rotate_deg=req.rotate_deg
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8048)
