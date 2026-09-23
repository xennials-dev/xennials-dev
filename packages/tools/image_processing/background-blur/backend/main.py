import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services import BackgroundBlurService

app = FastAPI(title="Background Blur Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "background-blur"}

@app.post("/api/blur-background")
async def blur_background(
    file: UploadFile = File(...),
    blur_radius: int = Form(15),
    focal_x_pct: float = Form(0.5),
    focal_y_pct: float = Form(0.5),
    focal_radius_pct: float = Form(0.35)
):
    try:
        content = await file.read()
        res = BackgroundBlurService.apply_background_blur(
            content,
            blur_radius=blur_radius,
            focal_x_pct=focal_x_pct,
            focal_y_pct=focal_y_pct,
            focal_radius_pct=focal_radius_pct
        )
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8055))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
