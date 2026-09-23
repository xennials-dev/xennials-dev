export interface WordCompressResult {
  original_size_bytes: number;
  compressed_size_bytes: number;
  savings_percent: number;
  media_assets_optimized: number;
  data: string;
}
