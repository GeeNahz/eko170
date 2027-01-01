import type { ChecklistItem, TimelinePoint } from "./types";

// Race-weekend timeline — sourced from the Race Rules PDF (podium,
// final sweep) and each route's own published start wave (see
// routes/constants.ts's ROUTE_170_DETAIL/ROUTE_70_DETAIL
// startWaveBody) rather than inventing a single blended start time.
// Assembly time isn't published anywhere yet — marked To be confirmed
// per the organisers' own instruction to flag outstanding details this
// way, same as the race-pack collection box below.
export const RACE_WEEKEND_TIMELINE: TimelinePoint[] = [
  { id: "assembly", time: "To be confirmed", label: "Assembly" },
  { id: "start", time: "06:00 / 06:45", label: "Start (170 km / 94.5 km)" },
  { id: "podium", time: "12:30", label: "Podium" },
  { id: "final-sweep", time: "13:30", label: "Final sweep" },
];

export const RIDER_CHECKLIST: ChecklistItem[] = [
  {
    id: "id",
    label: "ID",
    body: "Bring a government-issued identity document for inspection — required for all riders, and compulsory for Junior entrants and prospective prize winners.",
  },
  {
    id: "under-18-consent",
    label: "Under-18 consent",
    body: "Riders aged 16 or 17 on race day must submit a signed parent/guardian consent form before race day.",
    href: "/docs/EKO170_2027_Parental_Consent.pdf",
    hrefLabel: "Download the consent form",
  },
  {
    id: "helmet",
    label: "Helmet",
    body: "An appropriately fitted cycling helmet must be worn and fastened throughout the ride — no helmet, no ride.",
  },
  {
    id: "number-and-chip",
    label: "Race number & timing chip",
    body: "Your number board, cable-tied to your handlebars, facing forward. Your race number, worn low down on the back of your cycling shirt. Your timing chip, fixed to your bicycle and clearly visible.",
  },
  {
    id: "number-board-return",
    label: "Number-board return",
    body: "After crossing the finish line, follow the marshals to the Medals / Board Return point to return your number board and collect your finisher medal.",
  },
];

export const RIDER_HELP_EMAIL = "info@eko170.com";

export const DOWNLOAD_ITEMS: { href: string; label: string }[] = [
  {
    href: "/docs/EKO170_2027_Race_Rules.pdf",
    label: "Race Rules & Regulations (PDF)",
  },
  {
    href: "/docs/EKO170_2027_Prize_Schedule.pdf",
    label: "Prize Schedule (PDF)",
  },
  {
    href: "/docs/EKO170_2027_Medal_Presentation.pdf",
    label: "Medal Presentation Sheet (PDF)",
  },
];

export const RIDER_INFORMATION_LAST_UPDATED = "1 January 2027";
