from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_watercolor

app = FastAPI(title="Watercolor Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class WatercolorRequest(BaseModel):
    subject: str = "Misty Mountain Lake at Sunrise"
    style: str = "wet_on_wet"
    paper_grain: str = "cold_press"
    pigment_palette: str = "coastal_marine"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "watercolor-generator", "port": 8038}

@app.post("/api/generate")
def generate(req: WatercolorRequest):
    return generate_watercolor(
        subject=req.subject,
        style=req.style,
        paper_grain=req.paper_grain,
        pigment_palette=req.pigment_palette
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8038)
