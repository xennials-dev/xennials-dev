export interface ActionFigureRequest {
  character_name: string;
  packaging_style: string;
  toy_scale: string;
  accessory: string;
}

export interface ActionFigureResponse {
  status: string;
  character_name: string;
  packaging_style: string;
  toy_scale: string;
  accessory: string;
  image_data: string;
  format: string;
}
