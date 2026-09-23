export type BlendMode = 'style_transfer' | 'subject_swap' | 'latent_merge';

export interface MultiImagesRequest {
  primary_image: string;
  reference_images: string[];
  reference_weights: number[];
  blend_mode: BlendMode;
  prompt: string;
  negative_prompt?: string;
}

export interface MultiImagesResponse {
  success: boolean;
  result_image_url: string;
  primary_image_url: string;
  references_count: number;
  blend_mode: BlendMode;
  prompt: string;
  inference_time_ms: number;
  engine: string;
}
