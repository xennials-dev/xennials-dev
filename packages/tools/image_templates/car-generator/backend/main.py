from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services import generate_car_concept

app = FastAPI(title="Car Generator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CarConceptRequest(BaseModel):
    vehicle_class: str = "hypercar"
    paint_color: str = "liquid_crimson"
    finish: str = "metallic"
    aero_kit: str = "gt_wing"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "car-generator", "port": 8041}

@app.post("/api/generate")
def generate(req: CarConceptRequest):
    return generate_car_concept(
        vehicle_class=req.vehicle_class,
        paint_color=req.paint_color,
        finish=req.finish,
        aero_kit=req.aero_kit
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8041)
