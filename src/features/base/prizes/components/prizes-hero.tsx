import { Reveal } from "@/components/motion/reveal";
import { PRIZES_LAST_UPDATED } from "../constants";

export function PrizesHero() {
  return (
    <div className="overflow-hidden bg-brand-teal-deep px-5 pt-7.5 pb-8.5 sm:mx-4 sm:mt-4 sm:rounded-[22px] sm:px-10 sm:pt-28 sm:pb-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-4 font-mono text-xs tracking-[1.5px] text-brand-yellow uppercase">
          ₦15,500,000 Prize Schedule
        </Reveal>
        <Reveal
          delay={0.1}
          className="font-heading mb-5 text-5xl leading-[0.95] font-black text-white uppercase italic sm:text-7xl"
        >
          Prizes &amp; Awards
        </Reveal>
        <Reveal
          delay={0.2}
          className="max-w-[640px] font-sans text-base leading-relaxed text-white/82"
        >
          Open, Junior, and KOM/QOM prize amounts for the 170 km Gran
          Fondo. The 94.5 km Medio Fondo is a timed, non-competitive ride
          with no podium or monetary prizes.
        </Reveal>
        <Reveal
          delay={0.25}
          className="mt-6 font-mono text-[11px] tracking-wide text-white/55 uppercase"
        >
          Last updated {PRIZES_LAST_UPDATED} · Lagos time (WAT)
        </Reveal>
      </div>
    </div>
  );
}
