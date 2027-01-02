import Link from "next/link";
import { ArrowRight, Medal } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";

export function MedalsPrizesSection() {
  return (
    <div>
      <SectionHeading number="04" title="Medals and prizes" />

      <Reveal className="flex flex-col items-start gap-4 rounded-xl border border-brand-cream-border bg-brand-cream px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <Medal className="mt-1 size-6 shrink-0 text-brand-yellow" />
          <div>
            <p className="font-sans text-sm leading-relaxed text-gray-600">
              Finishers of <strong>both distances</strong> receive a
              finisher medal. Cash prizes are awarded for the{" "}
              <strong>170 km Gran Fondo</strong> only. The podium
              ceremony is at <strong>12:30 pm</strong> (Lagos time) and
              will not wait for every rider to finish.
            </p>
          </div>
        </div>
        <Link
          href="/prizes"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-brand-green px-6 py-3.5 font-sans text-sm font-semibold text-white"
        >
          View prize amounts
          <ArrowRight className="size-4" />
        </Link>
      </Reveal>
    </div>
  );
}
