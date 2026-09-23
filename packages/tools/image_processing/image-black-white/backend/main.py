from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import threshold_image_processor

app = FastAPI(title="Image Black White API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ThresholdRequest(BaseModel):
    image_b64: Optional[str] = None
    threshold: int = 128
    dither: bool = False
    invert: bool = False

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-black-white", "port": 8047}

@app.post("/api/threshold")
def threshold_image(req: ThresholdRequest):
    return threshold_image_processor(
        image_b64=req.image_b64,
        threshold=req.threshold,
        dither=req.dither,
        invert=req.invert
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8047)
