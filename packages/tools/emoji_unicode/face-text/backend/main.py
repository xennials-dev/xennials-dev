import os
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from services import FaceTextService

app = FastAPI(title="Face Text Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "face-text"}

@app.get("/api/faces")
def get_faces(
    category: str = Query("all", description="Category filter"),
    q: str = Query("", description="Search query")
):
    try:
        data = FaceTextService.get_faces(category=category, q=q)
        return {"count": len(data), "faces": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8066))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
