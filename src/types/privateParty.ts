export interface PrivateParty {
  id_privateparty: number;
  cHostName: string;
  cPhone: string;
  cEmail: string;
  dtEvent: string;
  id_store: number;
  storeName?: string;
  bOffsite: boolean;
  cEventAddress?: string;
  cCity?: string;
  cState?: string;
  cZipCode?: string;
  iEstimatedAttendees: number;
  id_painting?: number;
  paintingName?: string;
  cCardType?: string;
  cCardLastFour?: string;
  nDepositAmount: number;
  cStatus: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  cNotes?: string;
}
