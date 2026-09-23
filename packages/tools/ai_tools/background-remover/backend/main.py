from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal, Optional
from services import process_remove_background

app = FastAPI(
    title="Xennials Background Remover Engine",
    description="Privacy-first, local background matting and segmentation service.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RemoveBackgroundRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded input image")
    model_variant: Literal["u2net", "birefnet", "isnet"] = Field("birefnet")
    background_replacement: Literal["transparent", "solid_color", "blur"] = Field("transparent")
    bg_color: Optional[str] = Field("#ffffff")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "background-remover", "privacy": "local-air-gapped"}

@app.post("/api/remove-bg")
async def remove_bg(payload: RemoveBackgroundRequest):
    try:
        result = await process_remove_background(
            image_base64=payload.image,
            model_variant=payload.model_variant,
            background_replacement=payload.background_replacement,
            bg_color=payload.bg_color or "#ffffff"
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8007)
