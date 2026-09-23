export interface WallpaperRequest {
  theme: string;
  aspect_ratio: string;
  color_scheme: string;
  oled_black: boolean;
}

export interface WallpaperResponse {
  status: string;
  theme: string;
  aspect_ratio: string;
  width: number;
  height: number;
  image_data: string;
  format: string;
}
