export interface GrayscaleRequest {
  image_b64?: string;
  preset: string;
}

export interface GrayscaleResponse {
  status: string;
  preset: string;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
