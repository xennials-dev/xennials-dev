from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_blacklight_art

app = FastAPI(title="Blacklight Art Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BlacklightArtRequest(BaseModel):
    subject: str = "Bioluminescent Jellyfish Mandala"
    theme: str = "psychedelic"
    uv_intensity: int = 80
    neon_palette: str = "electric_rave"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "blacklight-art-generator", "port": 8035}

@app.post("/api/generate")
def generate(req: BlacklightArtRequest):
    return generate_blacklight_art(
        subject=req.subject,
        theme=req.theme,
        uv_intensity=req.uv_intensity,
        neon_palette=req.neon_palette
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8035)
