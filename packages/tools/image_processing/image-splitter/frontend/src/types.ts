export interface SplitTile {
  row: number;
  col: number;
  index: number;
  width: number;
  height: number;
  data: string;
}

export interface SplitResult {
  rows: number;
  cols: number;
  total_tiles: number;
  original_width: number;
  original_height: number;
  tiles: SplitTile[];
}
