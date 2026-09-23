export interface ThresholdRequest {
  image_b64?: string;
  threshold: number;
  dither: boolean;
  invert: boolean;
}

export interface ThresholdResponse {
  status: string;
  threshold: number;
  dither: boolean;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
