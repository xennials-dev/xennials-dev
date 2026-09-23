export interface CompressResponse {
  original_size_bytes: number;
  compressed_size_bytes: number;
  savings_percent: number;
  crf: number;
  resolution: string;
  audio_bitrate: string;
  data: string;
}
