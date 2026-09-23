export type GraffitiStyle = 
  | 'wildstyle'
  | 'bubble_throwup'
  | 'stencil_art'
  | 'calligraffiti'
  | 'block_burner';

export type WallSurface = 
  | 'red_brick'
  | 'subway_car'
  | 'cracked_concrete'
  | 'corrugated_metal';

export type Colorway = 
  | 'miami_vice'
  | 'toxic_sludge'
  | 'fire_burner'
  | 'electric_ice';

export interface GraffitiRequest {
  tag_text: string;
  style: GraffitiStyle;
  wall_surface: WallSurface;
  colorway: Colorway;
  has_drips: boolean;
}

export interface GraffitiResponse {
  success: boolean;
  image_url: string;
  tag_text: string;
  synthesized_prompt: string;
  style: GraffitiStyle;
  wall_surface: WallSurface;
  colorway: Colorway;
  colors: string[];
  has_drips: boolean;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
