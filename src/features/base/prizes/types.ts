export type PrizeTableRow = {
  position: string;
  columnA: string;
  columnB: string;
};

export type PrizeTable = {
  id: string;
  title: string;
  columnALabel: string;
  columnBLabel: string;
  rows: PrizeTableRow[];
};
