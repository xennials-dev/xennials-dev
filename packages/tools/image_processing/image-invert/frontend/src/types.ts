export interface InvertRequest {
  image_b64?: string;
  mode: string;
}

export interface InvertResponse {
  status: string;
  mode: string;
  width?: number;
  height?: number;
  image_data: string;
  format: string;
}
