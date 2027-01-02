import { LifeBuoy } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { RIDER_CHECKLIST, RIDER_HELP_EMAIL } from "../constants";
import { SectionHeading } from "./section-heading";

export function ChecklistSection() {
  return (
    <div>
      <SectionHeading number="03" title="Rider checklist and help" />

      <RevealGroup className="flex flex-col gap-3">
        {RIDER_CHECKLIST.map((item) => (
          <RevealItem
            key={item.id}
            className="rounded-xl border border-brand-cream-border bg-white px-5 py-4"
          >
            <h3 className="font-sans text-sm font-bold text-brand-teal">
              {item.label}
            </h3>
            <p className="mt-1 font-sans text-sm leading-relaxed text-gray-500">
              {item.body}
            </p>
            {item.href && (
              <a
                href={item.href}
                download
                className="mt-2 inline-block font-sans text-sm font-semibold text-brand-green underline underline-offset-2"
              >
                {item.hrefLabel}
              </a>
            )}
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="mt-4 flex items-start gap-4 rounded-xl border border-brand-cream-border bg-brand-cream px-5 py-5">
        <LifeBuoy className="mt-1 size-6 shrink-0 text-brand-green" />
        <div>
          <h3 className="font-sans text-base font-bold text-brand-teal">
            Breakdown, medical assistance, or withdrawal
          </h3>
          <p className="mt-1 font-sans text-sm leading-relaxed text-gray-500">
            Follow the instructions of marshals, police, medical teams
            and race officials on course. If you need to withdraw,
            notify an official wherever practicable — you must not
            continue as a competitive participant after being
            withdrawn. For official rider help, contact{" "}
            <a
              href={`mailto:${RIDER_HELP_EMAIL}`}
              className="font-semibold text-brand-green"
            >
              {RIDER_HELP_EMAIL}
            </a>
            .
          </p>
        </div>
      </Reveal>
    </div>
  );
}
