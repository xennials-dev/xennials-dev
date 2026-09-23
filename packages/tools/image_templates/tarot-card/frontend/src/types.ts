export type ArcanaCard = 
  | 'the_fool'
  | 'the_magician'
  | 'the_high_priestess'
  | 'the_empress'
  | 'the_emperor'
  | 'the_lovers'
  | 'the_chariot'
  | 'strength'
  | 'the_hermit'
  | 'wheel_of_fortune'
  | 'death'
  | 'the_tower'
  | 'the_star'
  | 'the_moon'
  | 'the_sun'
  | 'the_world'
  | 'custom';

export type TarotStyle = 
  | 'rider_waite'
  | 'gothic_occult'
  | 'golden_dawn'
  | 'cyberpunk_tarot'
  | 'minimalist_sacred';

export type CardState = 'upright' | 'reversed';

export interface TarotCardRequest {
  arcana_card: ArcanaCard;
  custom_prompt?: string;
  tarot_style: TarotStyle;
  card_state: CardState;
}

export interface TarotCardResponse {
  success: boolean;
  card_url: string;
  arcana_card: ArcanaCard;
  tarot_style: TarotStyle;
  card_state: CardState;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
