import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import PDFCompressorService

app = FastAPI(title="PDF Compressor Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "pdf-compressor"}

@app.post("/api/compress")
async def compress_pdf(
    file: UploadFile = File(...),
    quality_level: str = Form("recommended")
):
    try:
        content = await file.read()
        res = PDFCompressorService.compress_pdf(content, quality_level=quality_level)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8059))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
