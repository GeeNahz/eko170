import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PdfDownloadRow } from "../../lib/components/pdf-download-row";
import { PRIZE_ELIGIBILITY_NOTES, PRIZE_TABLES } from "../constants";
import { PrizeTableView } from "./prize-table";

export function PrizesContent() {
  return (
    <div className="overflow-hidden bg-white px-5 pt-10 pb-11 sm:mx-4 sm:mt-4 sm:rounded-[22px] sm:px-10 sm:py-20">
      <div className="mx-auto w-full max-w-5xl">
        <RevealGroup className="flex flex-col gap-10">
          {PRIZE_TABLES.map((table) => (
            <RevealItem key={table.id}>
              <PrizeTableView table={table} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10 flex flex-col gap-3 rounded-xl border border-brand-cream-border bg-brand-cream px-5 py-5">
          {PRIZE_ELIGIBILITY_NOTES.map((note) => (
            <p
              key={note}
              className="font-sans text-sm leading-relaxed text-gray-600"
            >
              {note}
            </p>
          ))}
        </Reveal>

        <Reveal className="mt-10 flex flex-col gap-3">
          <PdfDownloadRow
            href="/docs/EKO170_2027_Prize_Schedule.pdf"
            label="Prize Schedule (PDF)"
          />
          <PdfDownloadRow
            href="/docs/EKO170_2027_Race_Rules.pdf"
            label="Race Rules & Regulations (PDF)"
          />
        </Reveal>
      </div>
    </div>
  );
}
