export type BitDepth = 
  | '8bit_nes'
  | 'gameboy_green'
  | '16bit_snes'
  | '32bit_arcade'
  | 'isometric_city';

export type Category = 
  | 'scene'
  | 'character_sprite'
  | 'item_icon'
  | 'avatar';

export type PixelScale = 1 | 4 | 8 | 16;

export interface PixelArtRequest {
  prompt: string;
  bit_depth: BitDepth;
  category: Category;
  pixel_scale: PixelScale;
}

export interface PixelArtResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  bit_depth: BitDepth;
  category: Category;
  pixel_scale: PixelScale;
  palette_colors: string[];
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
