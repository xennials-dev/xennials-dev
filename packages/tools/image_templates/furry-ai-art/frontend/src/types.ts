export interface FurryArtRequest {
  character_name: string;
  species: string;
  primary_fur: string;
  expression: string;
  outfit: string;
}

export interface FurryArtResponse {
  status: string;
  character_name: string;
  species: string;
  primary_fur: string;
  expression: string;
  outfit: string;
  image_data: string;
  format: string;
}
