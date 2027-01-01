import type { PrizeTable } from "./types";

// Transcribed verbatim from EKO170_2027_Prize_Schedule.pdf (prepared
// 8 November 2026) — public/docs/EKO170_2027_Prize_Schedule.pdf is the
// same source document, linked below the tables for the exact figures.
export const PRIZE_TABLES: PrizeTable[] = [
  {
    id: "prize-open",
    title: "Open (170 km)",
    columnALabel: "Men",
    columnBLabel: "Women",
    rows: [
      { position: "1", columnA: "₦2,500,000", columnB: "₦2,500,000" },
      { position: "2", columnA: "₦1,000,000", columnB: "₦1,000,000" },
      { position: "3", columnA: "₦600,000", columnB: "₦600,000" },
      { position: "4", columnA: "₦300,000", columnB: "₦300,000" },
      { position: "5", columnA: "₦240,000", columnB: "₦240,000" },
      { position: "6", columnA: "₦200,000", columnB: "₦200,000" },
      { position: "7", columnA: "₦175,000", columnB: "₦175,000" },
      { position: "8", columnA: "₦150,000", columnB: "₦150,000" },
      { position: "9", columnA: "₦125,000", columnB: "₦125,000" },
      { position: "10", columnA: "₦110,000", columnB: "₦110,000" },
      { position: "11", columnA: "₦100,000", columnB: "—" },
      { position: "12", columnA: "₦95,000", columnB: "—" },
      { position: "13", columnA: "₦90,000", columnB: "—" },
      { position: "14", columnA: "₦85,000", columnB: "—" },
      { position: "15", columnA: "₦80,000", columnB: "—" },
      { position: "Total", columnA: "₦5,850,000", columnB: "₦5,400,000" },
    ],
  },
  {
    id: "prize-junior",
    title: "Junior",
    columnALabel: "Junior Male",
    columnBLabel: "Junior Female",
    rows: [
      { position: "1st", columnA: "₦800,000", columnB: "₦800,000" },
      { position: "2nd", columnA: "₦450,000", columnB: "₦450,000" },
      { position: "3rd", columnA: "₦250,000", columnB: "₦250,000" },
      { position: "Total", columnA: "₦1,500,000", columnB: "₦1,500,000" },
    ],
  },
  {
    id: "prize-kom-qom",
    title: "KOM / QOM",
    columnALabel: "KOM",
    columnBLabel: "QOM",
    rows: [
      { position: "1st", columnA: "₦350,000", columnB: "₦300,000" },
      { position: "2nd", columnA: "₦200,000", columnB: "₦200,000" },
      { position: "3rd", columnA: "₦100,000", columnB: "₦100,000" },
      { position: "Total", columnA: "₦650,000", columnB: "₦600,000" },
    ],
  },
];

export const PRIZE_ELIGIBILITY_NOTES: string[] = [
  "170 km prize eligibility: men must finish within 5 hours; women within 5 hours 30 minutes. The same limits apply to Open, Junior, and KOM/QOM prizes.",
  "Junior prizes: each Junior category (male, female) is counted separately, based on classified Junior finishers of the 170 km race — 1–3 finishers = one prize; 4 = two; 5 or more = three.",
  "Higher-prize rule: a Junior rider qualifying for both an Open and a Junior finishing prize receives the higher amount. If the amounts are equal, the Junior prize applies.",
];

export const PRIZES_LAST_UPDATED = "1 January 2027";
