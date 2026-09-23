import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import ColorPaletteService

app = FastAPI(title="Color Palette Extractor Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "color-palette"}

@app.post("/api/extract")
async def extract_palette(
    file: UploadFile = File(...),
    num_colors: int = Form(6)
):
    try:
        content = await file.read()
        res = ColorPaletteService.extract_palette(content, num_colors=num_colors)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8056))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
