export type ModelVariant = 'u2net' | 'birefnet' | 'isnet';
export type BgReplacement = 'transparent' | 'solid_color' | 'blur';

export interface RemoveBackgroundRequest {
  image: string;
  model_variant: ModelVariant;
  background_replacement: BgReplacement;
  bg_color?: string;
}

export interface RemoveBackgroundResponse {
  success: boolean;
  cutout_image_url: string;
  original_image_url: string;
  model_variant: string;
  background_replacement: string;
  bg_color: string;
  inference_time_ms: number;
  engine: string;
}
