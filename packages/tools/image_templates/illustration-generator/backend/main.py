from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_illustration

app = FastAPI(
    title="Xennials Professional Illustration Generator Engine",
    description="Privacy-first, local editorial, corporate vector & modern storybook illustration synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class IllustrationRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Illustration narrative or concept description")
    genre: Literal["tech_vector", "editorial_mag", "children_storybook", "risograph_grain", "gouache_textured"] = Field("tech_vector")
    palette: Literal["vibrant_tech", "warm_pastel", "earthy_forest", "mono_noir"] = Field("vibrant_tech")
    aspect_ratio: Literal["16:9", "1:1", "4:3"] = Field("16:9")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "illustration-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_illustration(payload: IllustrationRequest):
    try:
        result = await process_illustration(
            prompt=payload.prompt,
            genre=payload.genre,
            palette=payload.palette,
            aspect_ratio=payload.aspect_ratio
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8025)
