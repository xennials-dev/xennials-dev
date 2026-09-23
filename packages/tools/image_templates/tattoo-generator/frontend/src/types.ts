export type TattooStyle = 
  | 'fine_line'
  | 'traditional'
  | 'irezumi'
  | 'blackwork_dotwork'
  | 'neo_traditional'
  | 'biomechanical';

export type BodyPlacement = 'forearm' | 'chest' | 'shoulder' | 'back_spine' | 'thigh';

export interface TattooRequest {
  concept: string;
  tattoo_style: TattooStyle;
  body_placement: BodyPlacement;
  stencil_mode: boolean;
}

export interface TattooResponse {
  success: boolean;
  tattoo_url: string;
  concept: string;
  tattoo_style: TattooStyle;
  body_placement: BodyPlacement;
  stencil_mode: boolean;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
