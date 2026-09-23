from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_image_ocr

app = FastAPI(
    title="Xennials Image to Text OCR Engine",
    description="Privacy-first, local document OCR and structured text extraction service.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class OCRRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded image document")
    mode: Literal["raw", "markdown", "structured_json", "code"] = Field("markdown")
    language: str = Field("auto", description="Source language code")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "image-to-text", "privacy": "local-air-gapped"}

@app.post("/api/extract")
async def extract_text(payload: OCRRequest):
    try:
        result = await process_image_ocr(
            image_base64=payload.image,
            mode=payload.mode,
            language=payload.language
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8006)
