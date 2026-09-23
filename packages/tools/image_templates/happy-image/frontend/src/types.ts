export type JoyMood = 
  | 'pure_joy'
  | 'celebration'
  | 'cozy_comfort'
  | 'nature_serenity'
  | 'playful_friendship';

export type HappyPalette = 
  | 'golden_sunshine'
  | 'rainbow_pastel'
  | 'emerald_spring'
  | 'coral_sunrise';

export interface HappyImageRequest {
  prompt: string;
  mood: JoyMood;
  palette: HappyPalette;
}

export interface HappyImageResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  mood: JoyMood;
  palette: HappyPalette;
  colors: string[];
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
