export type Biome = 
  | 'floating_island'
  | 'glass_terrarium'
  | 'medieval_keep'
  | 'cyber_microblock'
  | 'fairy_bonsai';

export type Atmosphere = 
  | 'fireflies_twilight'
  | 'sunbeam_morning'
  | 'bioluminescent_cave'
  | 'autumn_crisp';

export interface MiniatureWorldRequest {
  prompt: string;
  biome: Biome;
  atmosphere: Atmosphere;
  tilt_shift_blur: boolean;
}

export interface MiniatureWorldResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  biome: Biome;
  atmosphere: Atmosphere;
  tilt_shift_blur: boolean;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
