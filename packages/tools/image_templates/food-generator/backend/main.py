from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Literal
from services import process_food_visual

app = FastAPI(
    title="Xennials Gourmet Food Visuals Generator Engine",
    description="Privacy-first, local gourmet culinary photography and menu visual synthesizer.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FoodVisualRequest(BaseModel):
    dish_description: str = Field(..., min_length=2, max_length=500, description="Dish name or culinary concept")
    cuisine: Literal["artisanal_burger", "italian_pizza_pasta", "japanese_ramen", "french_patisserie", "healthy_macro_bowl"] = Field("artisanal_burger")
    styling_lighting: Literal["steam_plume", "flatlay_overhead", "hero_45deg"] = Field("hero_45deg")

@app.get("/api/health")
async def health():
    return {"status": "online", "service": "food-generator", "privacy": "local-air-gapped"}

@app.post("/api/generate")
async def generate_food(payload: FoodVisualRequest):
    try:
        result = await process_food_visual(
            dish_description=payload.dish_description,
            cuisine=payload.cuisine,
            styling_lighting=payload.styling_lighting
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8029)
