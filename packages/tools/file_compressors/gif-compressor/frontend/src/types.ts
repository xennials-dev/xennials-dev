export interface GIFCompressResult {
  original_size_bytes: number;
  compressed_size_bytes: number;
  savings_percent: number;
  total_frames: number;
  colors: number;
  data: string;
}
