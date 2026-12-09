export type InventoryCategoryKey = 
  | 'paintings'
  | 'canvas'
  | 'woodCutOut'
  | 'paper'
  | 'drawing'
  | 'office'
  | 'general'
  | 'brushCleaning'
  | 'apparel'
  | 'promotional'
  | 'easels'
  | 'drinkware'
  | 'softBrushes'
  | 'candleSupplies'
  | 'candleFragrance';

export interface InventoryCategoryMeta {
  key: InventoryCategoryKey;
  label: string;
  description: string;
}

export interface InventoryRowItem {
  id_item: number;
  cname: string;
  category: InventoryCategoryKey;
  nCurrentStock: number;
  nPhysicalCount: number;
  cUnit: string;
  cnotes?: string;
}

export interface InventorySubmission {
  id_store: number;
  dtInventory: string;
  items: Array<{
    id_item: number;
    nPhysicalCount: number;
    cnotes?: string;
  }>;
}
