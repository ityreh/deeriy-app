export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
  price: number;
  cat: 'baby' | 'kids' | 'adults';
  fabric_en?: string;
  fabric_de?: string;
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  tag_en?: string;
  tag_de?: string;
}

export interface CartItem {
  id: string;
  slug?: string;
  name_en: string;
  name_de: string;
  price: number;
  size: string;
  color: string;
  qty: number;
}

export interface FabricZone {
  id: string;
  name_en: string;
  name_de: string;
}

export interface Fabric {
  id: string;
  name_en: string;
  name_de: string;
  hex: string;
  swatch: 'diagonal' | 'dot' | 'stripe' | 'weave';
  price: number;
  blurb_en: string;
  blurb_de: string;
}

export interface Pattern {
  id: string;
  name_en: string;
  name_de: string;
  blurb_en: string;
  blurb_de: string;
  basePrice: number;
  sizes: string[];
  zones: FabricZone[];
  illu: (colors: Record<string, string>) => string;
}
