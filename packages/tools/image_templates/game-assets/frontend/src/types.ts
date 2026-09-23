export type AssetType = 
  | 'mythic_weapon'
  | 'alchemy_potion'
  | 'treasure_chest'
  | 'scifi_crate'
  | 'spell_icon';

export type ArtStyle = 
  | 'stylized_handpainted'
  | 'gothic_medieval'
  | 'low_poly'
  | 'scifi_hardsurface';

export type ProjectionMode = 
  | 'isometric'
  | 'front_ortho'
  | 'perspective_3_4';

export interface GameAssetRequest {
  prompt: string;
  asset_type: AssetType;
  art_style: ArtStyle;
  projection: ProjectionMode;
}

export interface GameAssetResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  asset_type: AssetType;
  art_style: ArtStyle;
  projection: ProjectionMode;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
