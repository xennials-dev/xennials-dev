export interface ClipArtRequest {
  subject: string;
  category: string;
  outline_weight: string;
  color_palette: string;
  bg_transparent: boolean;
}

export interface ClipArtResponse {
  status: string;
  subject: string;
  category: string;
  image_data: string;
  format: string;
}
