export type CameraMotion = 'zoom_in' | 'pan_right' | 'pan_left' | 'fluid_ambient';

export interface ImageToVideoRequest {
  image: string;
  prompt?: string;
  motion_bucket_id: number;
  fps: 12 | 24;
  camera_motion: CameraMotion;
}

export interface ImageToVideoResponse {
  success: boolean;
  video_url: string;
  source_image_url: string;
  motion_bucket_id: number;
  fps: number;
  camera_motion: string;
  inference_time_ms: number;
  engine: string;
}
