export type ScenePreset = 
  | 'zen_garden'
  | 'rainy_cabin'
  | 'lofi_room'
  | 'mountain_lake'
  | 'ocean_lagoon'
  | 'custom';

export type ColorMood = 
  | 'warm_golden'
  | 'twilight_blue'
  | 'soft_pastel'
  | 'misty_green';

export type AspectRatio = '16:9' | '9:16' | '1:1';

export interface RelaxingImageRequest {
  scene_preset: ScenePreset;
  custom_scene?: string;
  color_mood: ColorMood;
  aspect_ratio: AspectRatio;
}

export interface RelaxingImageResponse {
  success: boolean;
  image_url: string;
  scene_preset: ScenePreset;
  color_mood: ColorMood;
  aspect_ratio: AspectRatio;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
