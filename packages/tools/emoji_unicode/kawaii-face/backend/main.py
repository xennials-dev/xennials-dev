import os
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from services import KaomojiService

app = FastAPI(title="Kawaii Face Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "kawaii-face"}

@app.get("/api/kaomoji")
def get_kaomojis(
    category: str = Query("all", description="Category filter"),
    q: str = Query("", description="Search query")
):
    try:
        data = KaomojiService.get_kaomoji(category=category, q=q)
        return {"count": len(data), "kaomoji": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8064))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
