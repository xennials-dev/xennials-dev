from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_action_figure

app = FastAPI(title="Action Figure Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ActionFigureRequest(BaseModel):
    character_name: str = "COMMANDER VORTEX"
    packaging_style: str = "retro_80s"
    toy_scale: str = "3.75 inch"
    accessory: str = "plasma_rifle"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "action-figure-generator", "port": 8042}

@app.post("/api/generate")
def generate(req: ActionFigureRequest):
    return generate_action_figure(
        character_name=req.character_name,
        packaging_style=req.packaging_style,
        toy_scale=req.toy_scale,
        accessory=req.accessory
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8042)
