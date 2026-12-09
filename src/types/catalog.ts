export interface Store {
  id_store: number;
  cstore: string;
  caddress: string;
  cphone: string;
  cmail: string;
  id_manager?: number;
  bActive: boolean;
}

export interface Artist {
  id_artist: number;
  cname: string;
  clastname: string;
  cmail: string;
  cphone: string;
  id_store: number;
  storeName?: string;
  bActive: boolean;
  hourlyRate?: number;
}

export interface Painting {
  id_painting: number;
  cpainting: string;
  curl_image?: string;
  cdescription?: string;
  id_surface?: number;
  surfaceName?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  bActive: boolean;
}

export interface ProductCategory {
  id_category: number;
  ccategory: string;
  bActive: boolean;
}

export interface ProductMeasure {
  id_measure: number;
  cmeasure: string;
  bActive: boolean;
}

export interface Product {
  id_product: number;
  cproduct: string;
  id_category: number;
  categoryName?: string;
  id_measure: number;
  measureName?: string;
  nprice: number;
  bActive: boolean;
}

export interface Surface {
  id_surface: number;
  csurface: string;
  bActive: boolean;
}
