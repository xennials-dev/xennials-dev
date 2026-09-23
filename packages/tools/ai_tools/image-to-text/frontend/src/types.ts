export type OCRMode = 'raw' | 'markdown' | 'structured_json' | 'code';

export interface OCRRequest {
  image: string;
  mode: OCRMode;
  language: string;
}

export interface OCRResponse {
  success: boolean;
  text: string;
  mode: OCRMode;
  language: string;
  confidence: number;
  lines_count: number;
  inference_time_ms: number;
  engine: string;
}
