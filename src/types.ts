export type ProductCategory =
  | 'Todos'
  | 'Zarcillos'
  | 'Pulseras'
  | 'Collares'
  | 'Lazos'
  | 'Cintillos'
  | 'Ganchitos';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  price: number;
  material: string;
  recommendedAge?: string;
  isKidsLine?: boolean;
  description: string;
  image: string;
  badge?: string;
}

export type StudioCategoryGroup = 'bisuteria' | 'cabello';

export type StudioModelId =
  | 'earring-drop'
  | 'earring-hoop'
  | 'earring-moon'
  | 'earring-flower'
  | 'bracelet'
  | 'bow-classic'
  | 'bow-boutique'
  | 'headband-knot'
  | 'hair-clips';

export type StudioMaterialId =
  | 'clay'
  | 'linen'
  | 'grosgrain'
  | 'acrylic'
  | 'beads';

export type StudioFastenerId =
  | 'stainless-steel'
  | 'silver-fantasy'
  | 'aged-bronze'
  | 'matte-painted'
  | 'soft-elastic'
  | 'lined-clip'
  | 'headband-arch';

export type PartKey =
  | 'topPiece'
  | 'bodyPiece'
  | 'detailPiece'
  | 'hardwarePiece'
  | 'beadA'
  | 'beadB'
  | 'beadC'
  | 'cordColor'
  | 'bowMain'
  | 'bowSecondary'
  | 'bowKnot'
  | 'hairBacking';

export interface PartColorSpec {
  key: PartKey;
  label: string;
  color: string;
  colorName: string;
}

export interface CustomDesignSpecs {
  group: StudioCategoryGroup;
  modelId: StudioModelId;
  modelName: string;
  materialId: StudioMaterialId;
  materialName: string;
  partColors: PartColorSpec[];
  customBeadCount?: number;
  fastenerId: StudioFastenerId;
  fastenerName: string;
}

export interface CartItem {
  cartId: string;
  type: 'catalog' | 'custom';
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category?: string;
  material?: string;
  recommendedAge?: string;
  customSpecs?: CustomDesignSpecs;
}
