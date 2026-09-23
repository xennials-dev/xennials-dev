export type AnimeStyle = 'ghibli' | 'shinkai' | 'shonen' | 'retro_90s' | 'edgerunner' | 'chibi';
export type AnimeExpression = 'confident' | 'happy' | 'serene' | 'determined';

export interface AnimePortraitRequest {
  image: string;
  anime_style: AnimeStyle;
  expression: AnimeExpression;
  strength: number;
}

export interface AnimePortraitResponse {
  success: boolean;
  result_image_url: string;
  original_image_url: string;
  anime_style: AnimeStyle;
  expression: AnimeExpression;
  strength: number;
  inference_time_ms: number;
  engine: string;
}
