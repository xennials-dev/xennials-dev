export interface BlacklightArtRequest {
  subject: string;
  theme: string;
  uv_intensity: number;
  neon_palette: string;
}

export interface BlacklightArtResponse {
  status: string;
  subject: string;
  theme: string;
  uv_intensity: number;
  image_data: string;
  format: string;
}
