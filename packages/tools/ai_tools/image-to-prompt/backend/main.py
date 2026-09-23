from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_image_to_prompt

app = FastAPI(
    title="Xennials Image to Prompt Engine",
    description="Privacy-first, local vision interrogator and prompt reverse-engineering service.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ImageToPromptRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded source image")
    flavor: Literal["detailed", "sdxl_tokens", "anime_tags", "compact"] = Field("sdxl_tokens")
    include_negative: bool = Field(True, description="Generate recommended negative prompt")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "image-to-prompt", "privacy": "local-air-gapped"}

@app.post("/api/interrogate")
async def interrogate_image(payload: ImageToPromptRequest):
    try:
        result = await process_image_to_prompt(
            image_base64=payload.image,
            flavor=payload.flavor,
            include_negative=payload.include_negative
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
