export interface BlurRequest {
  image_b64?: string;
  blur_type: string;
  radius: number;
}

export interface BlurResponse {
  status: string;
  blur_type: string;
  radius: number;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
