export type PetTheme = 'royal_renaissance' | 'cyberpunk_scout' | 'pixar_3d' | 'astronaut' | 'oil_canvas';

export interface PetPortraitRequest {
  image: string;
  theme: PetTheme;
  pet_name?: string;
  strength: number;
}

export interface PetPortraitResponse {
  success: boolean;
  result_image_url: string;
  original_image_url: string;
  theme: PetTheme;
  pet_name: string;
  strength: number;
  inference_time_ms: number;
  engine: string;
}
