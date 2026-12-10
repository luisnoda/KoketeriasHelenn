import type { PartKey, StudioModelId } from '../types';

export interface ColorSwatch {
  hex: string;
  name: string;
  group: 'calidos' | 'frios' | 'neutros' | 'metalicos';
}

export const FULL_COLOR_PALETTE: ColorSwatch[] = [
  // Tonos Cálidos
  { hex: '#C87D55', name: 'Terracota', group: 'calidos' },
  { hex: '#E8836B', name: 'Coral', group: 'calidos' },
  { hex: '#B83B48', name: 'Rojo Cereza', group: 'calidos' },
  { hex: '#D8A45C', name: 'Mostaza', group: 'calidos' },
  { hex: '#C9643B', name: 'Naranja Quemado', group: 'calidos' },
  { hex: '#F3DC99', name: 'Amarillo Pastel', group: 'calidos' },

  // Tonos Fríos
  { hex: '#9BBFD4', name: 'Azul Cielo', group: 'frios' },
  { hex: '#2B3E5A', name: 'Azul Marino', group: 'frios' },
  { hex: '#8A9A86', name: 'Verde Salvia', group: 'frios' },
  { hex: '#2E6F5E', name: 'Verde Esmeralda', group: 'frios' },
  { hex: '#A8D5BA', name: 'Menta', group: 'frios' },
  { hex: '#C7B8CC', name: 'Lavanda', group: 'frios' },
  { hex: '#6D4C7D', name: 'Morado Uva', group: 'frios' },
  { hex: '#4FA3A5', name: 'Turquesa', group: 'frios' },

  // Pasteles y Neutros
  { hex: '#FFFDF9', name: 'Blanco Hueso', group: 'neutros' },
  { hex: '#EAE0D2', name: 'Crema', group: 'neutros' },
  { hex: '#D8C8B8', name: 'Beige', group: 'neutros' },
  { hex: '#DFB7B2', name: 'Rosa Palo', group: 'neutros' },
  { hex: '#BFC4C8', name: 'Gris Perla', group: 'neutros' },
  { hex: '#5A3E32', name: 'Marrón Chocolate', group: 'neutros' },
  { hex: '#221E1D', name: 'Negro', group: 'neutros' },

  // Acabados de Bisutería
  { hex: '#AEB6BF', name: 'Acero Inoxidable', group: 'metalicos' },
  { hex: '#D8DCE0', name: 'Fantasía Plateada', group: 'metalicos' },
  { hex: '#8C6D46', name: 'Bronce Envejecido', group: 'metalicos' },
];

export const HARDWARE_PRESETS: ColorSwatch[] = [
  { hex: '#AEB6BF', name: 'Acero Inoxidable', group: 'metalicos' },
  { hex: '#D8DCE0', name: 'Fantasía Plateada', group: 'metalicos' },
  { hex: '#8C6D46', name: 'Bronce Envejecido', group: 'metalicos' },
  { hex: '#221E1D', name: 'Acabado Mate Pintado', group: 'neutros' },
];

export interface PartDefinition {
  key: PartKey;
  label: string;
  hint: string;
  isHardware?: boolean;
}

export function getPartsForModel(modelId: StudioModelId): PartDefinition[] {
  if (modelId === 'bracelet') {
    return [
      { key: 'beadA', label: 'Cuenta A', hint: 'Cuentas principales alternadas' },
      { key: 'beadB', label: 'Cuenta B', hint: 'Segundo grupo de cuentas' },
      { key: 'beadC', label: 'Cuenta C / Dije central', hint: 'Acento y dije central' },
      { key: 'cordColor', label: 'Hilo / cordón y broche', hint: 'Base de sujeción', isHardware: true },
    ];
  }

  if (
    modelId === 'earring-drop' ||
    modelId === 'earring-hoop' ||
    modelId === 'earring-moon' ||
    modelId === 'earring-flower'
  ) {
    return [
      { key: 'topPiece', label: 'Pieza superior / base', hint: 'Cabujón o flor superior' },
      { key: 'bodyPiece', label: 'Pieza colgante / cuerpo', hint: 'Silueta principal del zarcillo' },
      { key: 'detailPiece', label: 'Detalles / pétalos o centros', hint: 'Acentos y centros' },
      { key: 'hardwarePiece', label: 'Aro / gancho de bisutería', hint: 'Plateado, acero, bronce o pintado', isHardware: true },
    ];
  }

  return [
    { key: 'bowMain', label: 'Cuerpo principal', hint: 'Lazos o banda superior' },
    { key: 'bowSecondary', label: 'Capa secundaria / colas', hint: 'Capas internas o colas' },
    { key: 'bowKnot', label: 'Nudo central', hint: 'Centro o detalle de cierre' },
    { key: 'hairBacking', label: 'Banda / cintillo / forro', hint: 'Sujeción inferior', isHardware: true },
  ];
}

export function getColorName(hex: string): string {
  const normalized = hex.toLowerCase();
  const match =
    FULL_COLOR_PALETTE.find((c) => c.hex.toLowerCase() === normalized) ||
    HARDWARE_PRESETS.find((c) => c.hex.toLowerCase() === normalized);
  return match ? match.name : hex.toUpperCase();
}

export const HARMONIC_COMBOS: Record<
  'earring' | 'bracelet' | 'hair',
  Array<Partial<Record<PartKey, string>>>
> = {
  earring: [
    { topPiece: '#DFB7B2', bodyPiece: '#C87D55', detailPiece: '#EAE0D2', hardwarePiece: '#8C6D46' },
    { topPiece: '#8A9A86', bodyPiece: '#EAE0D2', detailPiece: '#D8A45C', hardwarePiece: '#AEB6BF' },
    { topPiece: '#2B3E5A', bodyPiece: '#9BBFD4', detailPiece: '#FFFDF9', hardwarePiece: '#D8DCE0' },
    { topPiece: '#6D4C7D', bodyPiece: '#C7B8CC', detailPiece: '#DFB7B2', hardwarePiece: '#AEB6BF' },
    { topPiece: '#C9643B', bodyPiece: '#F3DC99', detailPiece: '#5A3E32', hardwarePiece: '#8C6D46' },
    { topPiece: '#2E6F5E', bodyPiece: '#A8D5BA', detailPiece: '#FFFDF9', hardwarePiece: '#D8DCE0' },
  ],
  bracelet: [
    { beadA: '#C87D55', beadB: '#EAE0D2', beadC: '#8A9A86', cordColor: '#8C6D46' },
    { beadA: '#9BBFD4', beadB: '#FFFDF9', beadC: '#4FA3A5', cordColor: '#D8DCE0' },
    { beadA: '#DFB7B2', beadB: '#D8C8B8', beadC: '#B83B48', cordColor: '#AEB6BF' },
    { beadA: '#2E6F5E', beadB: '#D8A45C', beadC: '#EAE0D2', cordColor: '#8C6D46' },
    { beadA: '#6D4C7D', beadB: '#C7B8CC', beadC: '#F3DC99', cordColor: '#D8DCE0' },
  ],
  hair: [
    { bowMain: '#DFB7B2', bowSecondary: '#EAE0D2', bowKnot: '#C87D55', hairBacking: '#D8C8B8' },
    { bowMain: '#8A9A86', bowSecondary: '#FFFDF9', bowKnot: '#D8A45C', hairBacking: '#EAE0D2' },
    { bowMain: '#9BBFD4', bowSecondary: '#FFFDF9', bowKnot: '#2B3E5A', hairBacking: '#BFC4C8' },
    { bowMain: '#C7B8CC', bowSecondary: '#DFB7B2', bowKnot: '#6D4C7D', hairBacking: '#EAE0D2' },
    { bowMain: '#E8836B', bowSecondary: '#F3DC99', bowKnot: '#C9643B', hairBacking: '#D8C8B8' },
  ],
};
