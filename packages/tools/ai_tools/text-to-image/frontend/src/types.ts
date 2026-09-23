export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3';

export type StylePreset = 
  | 'photorealistic'
  | 'cinematic'
  | 'cyberpunk'
  | 'anime'
  | 'oil_painting'
  | '3d_render'
  | 'none';

export interface GenerationRequest {
  prompt: string;
  negative_prompt?: string;
  aspect_ratio: AspectRatio;
  style_preset: StylePreset;
  enhance_prompt: boolean;
  steps: number;
  guidance_scale: number;
}

export interface GenerationResponse {
  success: boolean;
  image_url: string;
  original_prompt: string;
  enhanced_prompt: string;
  dimensions: {
    width: number;
    height: number;
  };
  style_preset: string;
  aspect_ratio: string;
  steps: number;
  guidance_scale: number;
  inference_time_ms: number;
  engine: string;
}
