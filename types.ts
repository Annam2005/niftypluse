
export interface Bhavcopy {
  id: number;
  symbol: string;
  date: string;
  close: number;
  deliveryQty: number;
  deliveryPercent: number;
  volume: number;
}

export interface FiiDiiData {
  date: string;
  fiiBuy: number;
  fiiSell: number;
  diiBuy: number;
  diiSell: number;
  fiiNet: number;
  diiNet: number;
}

export interface Alert {
  id: number;
  condition: string;
  value: string;
  active: boolean;
}
