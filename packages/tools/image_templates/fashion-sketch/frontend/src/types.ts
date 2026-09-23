export type FashionSilhouette = 
  | 'haute_couture'
  | 'cyber_techwear'
  | 'tailored_suit'
  | 'boho_streetwear'
  | 'avant_garde';

export type SketchMedium = 
  | 'watercolor_wash'
  | 'copic_marker'
  | 'pencil_croquis';

export type FabricPalette = 
  | 'obsidian_noir'
  | 'royal_emerald'
  | 'champagne_gold'
  | 'iridescent_silver';

export interface FashionSketchRequest {
  outfit_concept: string;
  silhouette: FashionSilhouette;
  medium: SketchMedium;
  palette: FabricPalette;
}

export interface FashionSketchResponse {
  success: boolean;
  image_url: string;
  outfit_concept: string;
  synthesized_prompt: string;
  silhouette: FashionSilhouette;
  medium: SketchMedium;
  palette: FabricPalette;
  colors: string[];
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
