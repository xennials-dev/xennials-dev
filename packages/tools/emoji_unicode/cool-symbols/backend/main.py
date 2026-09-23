import os
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from services import CoolSymbolsService

app = FastAPI(title="Cool Symbols Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "cool-symbols"}

@app.get("/api/symbols")
def get_symbols(
    category: str = Query("all", description="Category filter"),
    q: str = Query("", description="Search query")
):
    try:
        data = CoolSymbolsService.get_symbols(category=category, q=q)
        return {"count": len(data), "symbols": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8065))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
