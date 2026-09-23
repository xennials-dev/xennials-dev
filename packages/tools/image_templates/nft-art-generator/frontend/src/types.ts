export type Archetype = 
  | 'cyber_samurai'
  | 'bored_ape'
  | 'pixel_punks'
  | 'cosmic_astronaut'
  | 'mecha_diorama';

export interface Trait {
  trait_type: string;
  value: string;
}

export interface NFTArtRequest {
  concept: string;
  archetype: Archetype;
  collection_name: string;
  forced_rarity: string;
}

export interface NFTArtResponse {
  success: boolean;
  image_url: string;
  concept: string;
  archetype: Archetype;
  collection_name: string;
  token_id: number;
  rarity_tier: string;
  rarity_color: string;
  rarity_score: number;
  traits: Trait[];
  metadata: {
    name: string;
    description: string;
    image: string;
    token_id: number;
    attributes: Trait[];
    compiler: string;
  };
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
