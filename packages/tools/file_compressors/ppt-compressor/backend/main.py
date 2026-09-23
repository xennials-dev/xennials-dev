import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import PPTCompressorService

app = FastAPI(title="PPT Compressor Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ppt-compressor"}

@app.post("/api/compress")
async def compress_presentation(
    file: UploadFile = File(...),
    image_quality: int = Form(70)
):
    try:
        content = await file.read()
        res = PPTCompressorService.compress_pptx(content, image_quality=image_quality)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8062))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
