export type ZodiacSign = 
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type CardStyle = 
  | 'gold_art_nouveau'
  | 'celestial_nebula'
  | 'sacred_geometry'
  | 'vintage_woodcut'
  | 'cyberpunk_constellation';

export type CardAspectRatio = '2:3' | '1:1' | '9:16';

export interface ZodiacCardRequest {
  zodiac_sign: ZodiacSign;
  card_style: CardStyle;
  card_title?: string;
  aspect_ratio: CardAspectRatio;
}

export interface ZodiacCardResponse {
  success: boolean;
  card_url: string;
  zodiac_sign: ZodiacSign;
  card_style: CardStyle;
  card_title: string;
  aspect_ratio: string;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
