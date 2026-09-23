export interface DndCharacterRequest {
  race?: string;
  dnd_class?: string;
}

export interface DndStats {
  STR: number;
  DEX: number;
  CON: number;
  INT: number;
  WIS: number;
  CHA: number;
}

export interface DndCharacterResponse {
  status: string;
  name: string;
  race: string;
  dnd_class: string;
  alignment: string;
  stats: DndStats;
  image_data: string;
  format: string;
}
