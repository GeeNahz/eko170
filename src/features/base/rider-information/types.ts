export type TimelinePoint = {
  id: string;
  time: string;
  label: string;
};

export type ChecklistItem = {
  id: string;
  label: string;
  body: string;
  href?: string;
  hrefLabel?: string;
};
