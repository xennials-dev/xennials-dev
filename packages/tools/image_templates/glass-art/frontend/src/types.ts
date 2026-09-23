export interface GlassArtRequest {
  subject: string;
  window_type: string;
  lead_thickness: string;
  palette: string;
}

export interface GlassArtResponse {
  status: string;
  subject: string;
  window_type: string;
  lead_thickness: string;
  palette: string;
  image_data: string;
  format: string;
}
