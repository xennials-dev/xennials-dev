export type Cuisine = 
  | 'artisanal_burger'
  | 'italian_pizza_pasta'
  | 'japanese_ramen'
  | 'french_patisserie'
  | 'healthy_macro_bowl';

export type FoodLighting = 
  | 'steam_plume'
  | 'flatlay_overhead'
  | 'hero_45deg';

export interface FoodVisualRequest {
  dish_description: string;
  cuisine: Cuisine;
  styling_lighting: FoodLighting;
}

export interface FoodVisualResponse {
  success: boolean;
  image_url: string;
  dish_description: string;
  synthesized_prompt: string;
  cuisine: Cuisine;
  styling_lighting: FoodLighting;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
