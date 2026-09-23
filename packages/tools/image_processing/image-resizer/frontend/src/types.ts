export interface ResizeRequest {
  image_b64?: string;
  target_w: number;
  target_h: number;
  mode: string;
}

export interface ResizeResponse {
  status: string;
  width: number;
  height: number;
  mode: string;
  image_data: string;
  format: string;
}
