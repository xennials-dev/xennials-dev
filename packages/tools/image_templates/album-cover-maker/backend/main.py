from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_album_cover

app = FastAPI(title="Album Cover Maker API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AlbumCoverRequest(BaseModel):
    artist_name: str = "AURA SOUNDSYSTEM"
    album_title: str = "MIDNIGHT HORIZON"
    genre: str = "synthwave"
    include_parental: bool = True
    texture_overlay: bool = True

@app.get("/health")
def health():
    return {"status": "healthy", "service": "album-cover-maker", "port": 8037}

@app.post("/api/generate")
def generate(req: AlbumCoverRequest):
    return generate_album_cover(
        artist_name=req.artist_name,
        album_title=req.album_title,
        genre=req.genre,
        include_parental=req.include_parental,
        texture_overlay=req.texture_overlay
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8037)
