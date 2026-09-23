export type IllustrationGenre = 
  | 'tech_vector'
  | 'editorial_mag'
  | 'children_storybook'
  | 'risograph_grain'
  | 'gouache_textured';

export type IllustrationPalette = 
  | 'vibrant_tech'
  | 'warm_pastel'
  | 'earthy_forest'
  | 'mono_noir';

export type AspectRatio = '16:9' | '1:1' | '4:3';

export interface IllustrationRequest {
  prompt: string;
  genre: IllustrationGenre;
  palette: IllustrationPalette;
  aspect_ratio: AspectRatio;
}

export interface IllustrationResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  genre: IllustrationGenre;
  palette: IllustrationPalette;
  colors: string[];
  aspect_ratio: AspectRatio;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
