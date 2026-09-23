from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_pencil_drawing

app = FastAPI(
    title="Xennials Pencil Drawing Art Engine",
    description="Privacy-first, local graphite, charcoal, and fine art sketch synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PencilSketchRequest(BaseModel):
    prompt: str = Field(..., min_length=2, max_length=500, description="Sketch subject or scene description")
    medium: Literal["soft_graphite", "charcoal_smudge", "fine_hatch", "sepia_conte", "colored_pencil"] = Field("soft_graphite")
    paper: Literal["cold_press", "bristol_board", "toned_parchment", "kraft_paper"] = Field("toned_parchment")
    contrast_level: Literal["subtle_soft", "balanced", "high_chiaroscuro"] = Field("balanced")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "pencil-drawing-art", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_sketch(payload: PencilSketchRequest):
    try:
        result = await process_pencil_drawing(
            prompt=payload.prompt,
            medium=payload.medium,
            paper=payload.paper,
            contrast_level=payload.contrast_level
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8019)
