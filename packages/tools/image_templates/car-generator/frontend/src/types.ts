export interface CarConceptRequest {
  vehicle_class: string;
  paint_color: string;
  finish: string;
  aero_kit: string;
}

export interface CarConceptResponse {
  status: string;
  vehicle_class: string;
  paint_color: string;
  finish: string;
  aero_kit: string;
  image_data: string;
  format: string;
}
