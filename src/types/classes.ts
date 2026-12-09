export interface ClassRecord {
  id_historypainting: number;
  dtclass: string;
  id_store: number;
  storeName?: string;
  id_artist: number;
  artistName?: string;
  id_assistant?: number;
  assistantName?: string;
  id_painting: number;
  paintingName?: string;
  iattendees: number;
  bPreSketch: boolean;
  bPrePaint: boolean;
  bOffSite: boolean;
  id_surface: number;
  surfaceName?: string;
  nHours: number;
  cnotes?: string;
}

export interface ClassCaptureForm {
  dtclass: string;
  id_store: number;
  id_artist: number;
  id_assistant?: number;
  id_painting: number;
  iattendees: number;
  bPreSketch: boolean;
  bPrePaint: boolean;
  bOffSite: boolean;
  id_surface: number;
  nHours: number;
  cnotes?: string;
  id_user?: number;
}
