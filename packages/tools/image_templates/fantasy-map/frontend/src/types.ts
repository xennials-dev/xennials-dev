export type MapStyle = 
  | 'tolkien_parchment'
  | 'dnd_regional'
  | 'nautical_chart'
  | 'grimdark_war';

export type MapPalette = 
  | 'aged_sepia'
  | 'dnd_color'
  | 'ocean_maritime';

export interface FantasyMapRequest {
  realm_name: string;
  geographic_lore: string;
  style: MapStyle;
  palette: MapPalette;
  has_compass_rose: boolean;
}

export interface FantasyMapResponse {
  success: boolean;
  image_url: string;
  realm_name: string;
  geographic_lore: string;
  synthesized_prompt: string;
  style: MapStyle;
  palette: MapPalette;
  has_compass_rose: boolean;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
