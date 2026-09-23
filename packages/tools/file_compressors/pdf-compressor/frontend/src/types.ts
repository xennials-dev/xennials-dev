export interface PDFCompressResult {
  original_size_bytes: number;
  compressed_size_bytes: number;
  savings_percent: number;
  page_count: number;
  quality_level: string;
  data: string;
}
