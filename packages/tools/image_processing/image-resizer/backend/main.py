from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from services import resize_image_processor

app = FastAPI(title="Image Resizer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ResizeRequest(BaseModel):
    image_b64: Optional[str] = None
    target_w: int = 800
    target_h: int = 600
    mode: str = "fit"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "image-resizer", "port": 8051}

@app.post("/api/resize")
def resize_image(req: ResizeRequest):
    return resize_image_processor(
        image_b64=req.image_b64,
        target_w=req.target_w,
        target_h=req.target_h,
        mode=req.mode
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8051)
