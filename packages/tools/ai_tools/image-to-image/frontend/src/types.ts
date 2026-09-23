export type StylePreset = 
  | 'photorealistic'
  | 'cyberpunk'
  | 'watercolor'
  | 'anime'
  | 'clay'
  | 'pixel_art'
  | 'oil_painting'
  | 'none';

export interface ImageToImageRequest {
  image: string;
  prompt: string;
  negative_prompt?: string;
  strength: number;
  style_preset: StylePreset;
  enhance_prompt: boolean;
}

export interface ImageToImageResponse {
  success: boolean;
  original_image_url: string;
  transformed_image_url: string;
  original_prompt: string;
  enhanced_prompt: string;
  strength: number;
  style_preset: string;
  inference_time_ms: number;
  engine: string;
}
