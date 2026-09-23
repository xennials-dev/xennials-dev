export interface HslRequest {
  image_b64?: string;
  hue: number;
  saturation: number;
  lightness: number;
}

export interface HslResponse {
  status: string;
  hue: number;
  saturation: number;
  lightness: number;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
