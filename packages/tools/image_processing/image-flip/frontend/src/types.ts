export interface FlipRequest {
  image_b64?: string;
  flip_h: boolean;
  flip_v: boolean;
  rotate_deg: number;
}

export interface FlipResponse {
  status: string;
  flip_h: boolean;
  flip_v: boolean;
  rotate_deg: number;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
