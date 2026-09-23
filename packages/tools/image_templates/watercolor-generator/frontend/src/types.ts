export interface WatercolorRequest {
  subject: string;
  style: string;
  paper_grain: string;
  pigment_palette: string;
}

export interface WatercolorResponse {
  status: string;
  subject: string;
  style: string;
  paper_grain: string;
  image_data: string;
  format: string;
}
