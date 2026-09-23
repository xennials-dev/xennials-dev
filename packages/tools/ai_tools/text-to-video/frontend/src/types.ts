export type AspectRatio = '16:9' | '9:16' | '1:1';
export type CameraMotion = 'zoom_in' | 'zoom_out' | 'pan_left' | 'pan_right' | 'orbit' | 'static';
export type FPS = 16 | 24 | 30;

export interface VideoGenerationRequest {
  prompt: string;
  negative_prompt?: string;
  duration_seconds: number;
  fps: FPS;
  aspect_ratio: AspectRatio;
  camera_motion: CameraMotion;
  motion_intensity: number;
  enhance_prompt: boolean;
}

export interface VideoGenerationResponse {
  success: boolean;
  video_url: string;
  original_prompt: string;
  enhanced_prompt: string;
  duration_seconds: number;
  fps: number;
  aspect_ratio: string;
  dimensions: {
    width: number;
    height: number;
  };
  camera_motion: string;
  motion_intensity: number;
  inference_time_ms: number;
  engine: string;
}
