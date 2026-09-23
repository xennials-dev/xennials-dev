export type LogoStyle = 
  | 'minimal_geometric'
  | 'tech_network'
  | 'luxury_monogram'
  | 'dynamic_mascot'
  | 'golden_ratio';

export type BrandPalette = 
  | 'silicon_cyan'
  | 'cyber_neon'
  | 'luxury_gold'
  | 'eco_emerald';

export interface LogoRequest {
  brand_name: string;
  industry_concept: string;
  style: LogoStyle;
  palette: BrandPalette;
  has_tagline: boolean;
  tagline: string;
}

export interface LogoResponse {
  success: boolean;
  image_url: string;
  brand_name: string;
  industry_concept: string;
  synthesized_prompt: string;
  style: LogoStyle;
  palette: BrandPalette;
  colors: string[];
  initials: string;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
