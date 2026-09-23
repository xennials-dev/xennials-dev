from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_wallpaper

app = FastAPI(title="Wallpaper Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class WallpaperRequest(BaseModel):
    theme: str = "Abstract Fluid Aurora"
    aspect_ratio: str = "desktop_16_9"
    color_scheme: str = "aurora"
    oled_black: bool = True

@app.get("/health")
def health():
    return {"status": "healthy", "service": "wallpaper-generator", "port": 8039}

@app.post("/api/generate")
def generate(req: WallpaperRequest):
    return generate_wallpaper(
        theme=req.theme,
        aspect_ratio=req.aspect_ratio,
        color_scheme=req.color_scheme,
        oled_black=req.oled_black
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8039)
