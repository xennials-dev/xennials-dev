export type PixarStyle = 
  | 'pixar_3d'
  | 'disney_renaissance'
  | 'cute_creature'
  | 'storybook_princess';

export type LightingPreset = 
  | 'studio_rim'
  | 'golden_sunset'
  | 'bioluminescent'
  | 'morning_sunshine';

export type CameraAngle = 
  | 'close_up'
  | 'medium_shot'
  | 'cinematic_wide';

export interface PixarDisneyRequest {
  prompt: string;
  style: PixarStyle;
  lighting: LightingPreset;
  camera_angle: CameraAngle;
}

export interface PixarDisneyResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  style: PixarStyle;
  lighting: LightingPreset;
  camera_angle: CameraAngle;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
