export type AnimeArchetype = 
  | 'magical_girl'
  | 'neko_maid'
  | 'school_slice_of_life'
  | 'fantasy_mage';

export type HairStyle = 
  | 'sakura_pink'
  | 'electric_cyan'
  | 'golden_honey'
  | 'lavender_violet';

export type Expression = 
  | 'sparkle_smile'
  | 'shy_blush'
  | 'playful_wink'
  | 'cute_pout';

export interface AnimeArtRequest {
  prompt: string;
  archetype: AnimeArchetype;
  hair_style: HairStyle;
  expression: Expression;
}

export interface AnimeArtResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  archetype: AnimeArchetype;
  hair_style: HairStyle;
  expression: Expression;
  hair_color: string;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
