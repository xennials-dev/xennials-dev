import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import GIFCompressorService

app = FastAPI(title="GIF Compressor Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "gif-compressor"}

@app.post("/api/compress")
async def compress_gif(
    file: UploadFile = File(...),
    colors: int = Form(64),
    skip_frames: int = Form(1),
    scale_pct: int = Form(100)
):
    try:
        content = await file.read()
        res = GIFCompressorService.compress_gif(
            content,
            colors=colors,
            skip_frames=skip_frames,
            scale_pct=scale_pct
        )
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8061))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
