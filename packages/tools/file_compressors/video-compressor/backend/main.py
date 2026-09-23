import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import VideoCompressorService

app = FastAPI(title="Video Compressor Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "video-compressor"}

@app.post("/api/compress")
async def compress_video(
    file: UploadFile = File(...),
    crf: int = Form(28),
    resolution: str = Form("original"),
    audio_bitrate: str = Form("96k")
):
    try:
        content = await file.read()
        res = VideoCompressorService.compress_video(
            content,
            filename=file.filename or "video.mp4",
            crf=crf,
            resolution=resolution,
            audio_bitrate=audio_bitrate
        )
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8058))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
