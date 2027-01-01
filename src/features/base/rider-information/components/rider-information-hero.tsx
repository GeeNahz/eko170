import { Reveal } from "@/components/motion/reveal";
import { RIDER_INFORMATION_LAST_UPDATED } from "../constants";

export function RiderInformationHero() {
  return (
    <div className="overflow-hidden bg-brand-teal-deep px-5 pt-7.5 pb-8.5 sm:mx-4 sm:mt-4 sm:rounded-[22px] sm:px-10 sm:pt-28 sm:pb-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-4 font-mono text-xs tracking-[1.5px] text-brand-yellow uppercase">
          Race Day
        </Reveal>
        <Reveal
          delay={0.1}
          className="font-heading mb-5 text-5xl leading-[0.95] font-black text-white uppercase italic sm:text-7xl"
        >
          Rider Information
        </Reveal>
        <Reveal
          delay={0.2}
          className="max-w-[640px] font-sans text-base leading-relaxed text-white/82"
        >
          Everything riders on either distance need for race weekend —
          schedule, route, checklist, and prizes.
        </Reveal>
        <Reveal
          delay={0.25}
          className="mt-6 font-mono text-[11px] tracking-wide text-white/55 uppercase"
        >
          Last updated {RIDER_INFORMATION_LAST_UPDATED} · Lagos time (WAT)
        </Reveal>
      </div>
    </div>
  );
}
