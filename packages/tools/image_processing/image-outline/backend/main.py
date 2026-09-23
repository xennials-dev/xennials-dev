import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import ImageOutlineService

app = FastAPI(title="Image Outline Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "image-outline"}

@app.post("/api/outline")
async def generate_outline(
    file: UploadFile = File(...),
    mode: str = Form("sketch"),
    threshold: int = Form(128)
):
    try:
        content = await file.read()
        res = ImageOutlineService.generate_outline(content, mode=mode, threshold=threshold)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8054))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
