export interface ClayArtRequest {
  character: string;
  clay_type: string;
  gloss_level: string;
  primary_color: string;
  mood: string;
}

export interface ClayArtResponse {
  status: string;
  character: string;
  clay_type: string;
  mood: string;
  image_data: string;
  format: string;
}
