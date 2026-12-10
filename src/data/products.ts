import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'zar-01',
    name: 'Zarcillos Gota Terracota',
    category: 'Zarcillos',
    price: 24,
    material: 'Arcilla Polimérica',
    description:
      'Moldeados a mano en arcilla polimérica ultraligera con acabado mate aterciopelado y argolla de acero inoxidable.',
    image:
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
    badge: 'Favorito',
  },
  {
    id: 'zar-02',
    name: 'Aros Orgánicos Sol de Arena',
    category: 'Zarcillos',
    price: 28,
    material: 'Arcilla Polimérica y Latón',
    description:
      'Aros geométricos inspirados en siluetas mediterráneas. Ligeros para usar todo el día con perno hipoalergénico.',
    image:
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'zar-03',
    name: 'Zarcillos Florales Brisa',
    category: 'Zarcillos',
    price: 26,
    material: 'Resina y Acero Inoxidable',
    description:
      'Pétalos translúcidos encapsulados en resina cristalina con centro en bronce envejecido. Delicadeza botánica artesanal.',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pul-01',
    name: 'Pulsera Cuentas Tierra & Salvia',
    category: 'Pulseras',
    price: 22,
    material: 'Cuentas Naturales',
    description:
      'Tejida con cuentas de cerámica artesanal, jaspe natural y separadores en fantasía plateada. Ajuste cómodo con nudo corredizo.',
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
    badge: 'Nuevo',
  },
  {
    id: 'pul-02',
    name: 'Pulsera Delicada Perla de Río',
    category: 'Pulseras',
    price: 30,
    material: 'Acero Inoxidable y Perlas',
    description:
      'Cadena fina en acero inoxidable hipoalergénico con perlas de río irregulares y dije martillado a mano.',
    image:
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'col-01',
    name: 'Collar Medallón Solsticio',
    category: 'Collares',
    price: 38,
    material: 'Bronce Envejecido',
    description:
      'Medallón texturizado a mano sobre cadena delicada de 45 cm. Ideal para llevar solo o en capas.',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    badge: 'Edición Limitada',
  },
  {
    id: 'col-02',
    name: 'Collar Choker Cuentas Boho',
    category: 'Collares',
    price: 32,
    material: 'Cuentas de Vidrio y Mostacillas',
    description:
      'Combinación cálida de tonos arena, terracota y perlas diminutas con broche artesanal.',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'laz-01',
    name: 'Lazo Clásico Lino Crudo',
    category: 'Lazos',
    price: 16,
    material: 'Tela de Lino/Algodón',
    recommendedAge: 'Niña 1-8 años',
    isKidsLine: true,
    description:
      'Confeccionado en lino lavado extra suave con pinza totalmente forrada para proteger el cabello fino.',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
    badge: 'Línea Infantil',
  },
  {
    id: 'laz-02',
    name: 'Lazo Boutique Rosa Empolvado',
    category: 'Lazos',
    price: 18,
    material: 'Cinta Grosgrain',
    recommendedAge: 'Bebé / Niña',
    isKidsLine: true,
    description:
      'Lazo multicapa con caída estructurada y textura acanalada en cinta grosgrain de alta calidad.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cin-01',
    name: 'Cintillo Nudo Suave Miel',
    category: 'Cintillos',
    price: 19,
    material: 'Algodón Orgánico',
    recommendedAge: 'Bebé 0-18m',
    isKidsLine: true,
    description:
      'Banda elástica ultra suave que no deja marcas ni presiona la cabecita del bebé. Nudo cosido a mano.',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
    badge: 'Suave para Bebé',
  },
  {
    id: 'cin-02',
    name: 'Cintillo Diadema Salvia',
    category: 'Cintillos',
    price: 21,
    material: 'Tela de Lino/Algodón',
    recommendedAge: 'Niña 2-10 años',
    isKidsLine: true,
    description:
      'Diadema flexible forrada en lino verde salvia con detalle fruncido y puntas acolchadas para mayor confort.',
    image:
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gan-01',
    name: 'Set Par de Ganchitos Mariposa',
    category: 'Ganchitos',
    price: 14,
    material: 'Tela de Lino y Fieltro',
    recommendedAge: 'Bebé / Niña',
    isKidsLine: true,
    description:
      'Par de pinzas antideslizantes forradas a mano en tonos crema y rosa empolvado. Ideales para primeros pelitos.',
    image:
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80',
    badge: 'Set x2',
  },
];
