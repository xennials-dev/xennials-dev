export type PencilMedium = 
  | 'soft_graphite'
  | 'charcoal_smudge'
  | 'fine_hatch'
  | 'sepia_conte'
  | 'colored_pencil';

export type PaperTexture = 
  | 'cold_press'
  | 'bristol_board'
  | 'toned_parchment'
  | 'kraft_paper';

export type ContrastLevel = 
  | 'subtle_soft'
  | 'balanced'
  | 'high_chiaroscuro';

export interface PencilSketchRequest {
  prompt: string;
  medium: PencilMedium;
  paper: PaperTexture;
  contrast_level: ContrastLevel;
}

export interface PencilSketchResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  medium: PencilMedium;
  paper: PaperTexture;
  contrast_level: ContrastLevel;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
