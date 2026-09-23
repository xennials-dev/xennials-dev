export interface AnimeArtRequest {
  prompt: string;
  era: string;
  character_type: string;
  lighting_vfx: string;
}

export interface AnimeArtResponse {
  status: string;
  prompt: string;
  era: string;
  character_type: string;
  lighting_vfx: string;
  image_data: string;
  format: string;
}
