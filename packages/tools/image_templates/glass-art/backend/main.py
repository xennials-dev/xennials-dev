from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_glass_art

app = FastAPI(title="Glass Art Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GlassArtRequest(BaseModel):
    subject: str = "Cathedral Rosette of the Sun"
    window_type: str = "gothic_rose"
    lead_thickness: str = "medium"
    palette: str = "cathedral_jewel"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "glass-art-generator", "port": 8040}

@app.post("/api/generate")
def generate(req: GlassArtRequest):
    return generate_glass_art(
        subject=req.subject,
        window_type=req.window_type,
        lead_thickness=req.lead_thickness,
        palette=req.palette
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8040)
