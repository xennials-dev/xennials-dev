from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_style_transfer

app = FastAPI(
    title="Xennials Image Style Transfer Engine",
    description="Privacy-first, local fine art neural style transfer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StyleTransferRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded source photo")
    art_style: Literal["starry_night", "monet_impressionism", "ukiyo_e", "picasso_cubism", "synthwave", "stained_glass", "charcoal"] = Field("starry_night")
    style_weight: float = Field(0.8, ge=0.2, le=1.0)
    preserve_color: bool = Field(False)

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "image-style-transfer", "privacy": "local-air-gapped"}

@app.post("/api/transfer")
async def transfer_style(payload: StyleTransferRequest):
    try:
        result = await process_style_transfer(
            image_base64=payload.image,
            art_style=payload.art_style,
            style_weight=payload.style_weight,
            preserve_color=payload.preserve_color
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8009)
