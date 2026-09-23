export type Hairstyle = 'fade' | 'buzz_cut' | 'bob' | 'pixie' | 'long_wavy' | 'curls' | 'braids';
export type HairColor = 'blonde' | 'black' | 'brown' | 'copper' | 'silver' | 'pink' | 'cyan' | 'original';

export interface HairstyleChangeRequest {
  image: string;
  hairstyle: Hairstyle;
  hair_color: HairColor;
  strength: number;
}

export interface HairstyleChangeResponse {
  success: boolean;
  result_image_url: string;
  original_image_url: string;
  hairstyle: Hairstyle;
  hair_color: HairColor;
  strength: number;
  inference_time_ms: number;
  engine: string;
}
