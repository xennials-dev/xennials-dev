export type CyberpunkArchetype = 
  | 'netrunner_trench'
  | 'street_samurai'
  | 'holographic_idol'
  | 'ripperdoc_tech';

export type NeonAccent = 
  | 'plasma_cyan'
  | 'acid_yellow'
  | 'magenta_glitch'
  | 'ultraviolet';

export type CyberAtmosphere = 
  | 'rainy_neotokyo'
  | 'night_city_alley'
  | 'blade_runner_smog';

export interface CyberpunkFashionRequest {
  outfit_concept: string;
  archetype: CyberpunkArchetype;
  neon_trim: NeonAccent;
  atmosphere: CyberAtmosphere;
}

export interface CyberpunkFashionResponse {
  success: boolean;
  image_url: string;
  outfit_concept: string;
  synthesized_prompt: string;
  archetype: CyberpunkArchetype;
  neon_trim: NeonAccent;
  atmosphere: CyberAtmosphere;
  neon_colors: string[];
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
