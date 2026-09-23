import os
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from services import EmojiService

app = FastAPI(title="Emoji Copy & Search Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "emoji-copy"}

@app.get("/api/emojis")
def get_emojis(
    q: str = Query("", description="Search query"),
    category: str = Query("all", description="Category filter")
):
    try:
        results = EmojiService.search_emojis(query=q, category=category)
        return {"count": len(results), "emojis": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8063))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
