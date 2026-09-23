export type AttireStyle = 'executive_suit' | 'smart_blazer' | 'studio_knit' | 'tech_casual' | 'healthcare';
export type BackdropOption = 'modern_office' | 'studio_gray' | 'architectural_brick' | 'urban_bokeh';
export type GenderPresentation = 'masculine' | 'feminine' | 'neutral';

export interface HeadshotRequest {
  image: string;
  attire: AttireStyle;
  backdrop: BackdropOption;
  gender_presentation: GenderPresentation;
}

export interface HeadshotResponse {
  success: boolean;
  result_image_url: string;
  original_image_url: string;
  attire: AttireStyle;
  backdrop: BackdropOption;
  gender_presentation: GenderPresentation;
  inference_time_ms: number;
  engine: string;
}
