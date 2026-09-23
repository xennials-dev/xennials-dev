import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from services import ImageCombinerService

app = FastAPI(title="Image Combiner Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "image-combiner"}

@app.post("/api/combine")
async def combine_images(
    files: List[UploadFile] = File(...),
    orientation: str = Form("horizontal"),
    gap: int = Form(10),
    margin: int = Form(10),
    bg_color: str = Form("#030712")
):
    try:
        images_bytes = [await f.read() for f in files]
        res = ImageCombinerService.combine_images(
            images_bytes,
            orientation=orientation,
            gap=gap,
            margin=margin,
            bg_color=bg_color
        )
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8057))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
