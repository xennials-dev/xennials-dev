export interface FaceBlurRequest {
  image_b64?: string;
  blur_mode: string;
  blur_strength: number;
  boxes?: number[][];
}

export interface FaceBlurResponse {
  status: string;
  blur_mode: string;
  faces_blurred: number;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
