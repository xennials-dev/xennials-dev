export type ArtStyle = 
  | 'starry_night'
  | 'monet_impressionism'
  | 'ukiyo_e'
  | 'picasso_cubism'
  | 'synthwave'
  | 'stained_glass'
  | 'charcoal';

export interface StyleTransferRequest {
  image: string;
  art_style: ArtStyle;
  style_weight: number;
  preserve_color: boolean;
}

export interface StyleTransferResponse {
  success: boolean;
  result_image_url: string;
  original_image_url: string;
  art_style: ArtStyle;
  style_weight: number;
  preserve_color: boolean;
  inference_time_ms: number;
  engine: string;
}
