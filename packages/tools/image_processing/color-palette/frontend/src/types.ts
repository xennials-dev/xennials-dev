export interface ColorSwatch {
  hex: string;
  rgb: [number, number, number];
  percentage: number;
}

export interface PaletteResult {
  num_colors: number;
  swatches: ColorSwatch[];
}
