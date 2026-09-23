export type MechaFramework = 
  | 'aerial_striker'
  | 'heavy_siege'
  | 'stealth_exo'
  | 'biomech_eva'
  | 'tactical_core';

export type EnergyCore = 
  | 'plasma_cyan'
  | 'fusion_gold'
  | 'darkmatter_violet'
  | 'crimson_overcharge';

export type ArmorFinish = 
  | 'factory_pristine'
  | 'battle_weathered'
  | 'stealth_matte';

export interface MechaSuitRequest {
  prompt: string;
  framework: MechaFramework;
  energy_core: EnergyCore;
  finish: ArmorFinish;
}

export interface MechaSuitResponse {
  success: boolean;
  image_url: string;
  prompt: string;
  synthesized_prompt: string;
  framework: MechaFramework;
  energy_core: EnergyCore;
  finish: ArmorFinish;
  core_color: string;
  dimensions: {
    width: number;
    height: number;
  };
  inference_time_ms: number;
  engine: string;
}
