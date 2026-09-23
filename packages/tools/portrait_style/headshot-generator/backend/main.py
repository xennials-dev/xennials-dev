from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_headshot_generation

app = FastAPI(
    title="Xennials AI Headshot Generator Engine",
    description="Privacy-first, local executive and professional headshot synthesis.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HeadshotRequest(BaseModel):
    image: str = Field(..., description="Base64 encoded selfie image")
    attire: Literal["executive_suit", "smart_blazer", "studio_knit", "tech_casual", "healthcare"] = Field("executive_suit")
    backdrop: Literal["modern_office", "studio_gray", "architectural_brick", "urban_bokeh"] = Field("modern_office")
    gender_presentation: Literal["masculine", "feminine", "neutral"] = Field("neutral")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "headshot-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_headshot(payload: HeadshotRequest):
    try:
        result = await process_headshot_generation(
            image_base64=payload.image,
            attire=payload.attire,
            backdrop=payload.backdrop,
            gender_presentation=payload.gender_presentation
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8011)
