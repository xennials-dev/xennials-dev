import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import ImageSplitterService

app = FastAPI(title="Image Splitter Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "image-splitter"}

@app.post("/api/split")
async def split_image(
    file: UploadFile = File(...),
    rows: int = Form(3),
    cols: int = Form(3)
):
    try:
        content = await file.read()
        res = ImageSplitterService.split_image(content, rows=rows, cols=cols)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8053))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
