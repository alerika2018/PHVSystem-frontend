export interface PayrollRow {
  id_artist: number;
  artistName: string;
  regularHours: number;
  offsiteHours: number;
  totalHours: number;
  hourlyRate: number;
  classPayment: number;
  bonuses: number;
  royalties: number;
  totalPayment: number;
  bPaid: boolean;
  dtPayment?: string;
}

export interface PayrollSummary {
  dInitDate: string;
  dEndDate: string;
  id_system: number;
  totalArtists: number;
  totalHours: number;
  totalAmount: number;
  rows: PayrollRow[];
}
