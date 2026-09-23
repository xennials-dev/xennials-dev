export type PromptFlavor = 'detailed' | 'sdxl_tokens' | 'anime_tags' | 'compact';

export interface ImageToPromptRequest {
  image: string;
  flavor: PromptFlavor;
  include_negative: boolean;
}

export interface ImageToPromptResponse {
  success: boolean;
  prompt: string;
  tokens: string[];
  negative_prompt: string;
  flavor: PromptFlavor;
  inference_time_ms: number;
  engine: string;
}
