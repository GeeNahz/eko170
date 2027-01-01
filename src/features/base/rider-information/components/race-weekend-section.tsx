import { MapPin, ShoppingBag } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { RACE_WEEKEND_TIMELINE } from "../constants";
import { SectionHeading } from "./section-heading";

// Eko Atlantic's known coordinate (routes/constants.ts's EKO_ATLANTIC) —
// linked out to Google Maps rather than an embedded Leaflet map, since
// this is a single point, not a route.
const EKO_ATLANTIC_MAPS_URL = "https://maps.google.com/?q=6.4166,3.4155";

export function RaceWeekendSection() {
  return (
    <div>
      <SectionHeading number="01" title="Race weekend" />

      <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RevealItem className="flex items-start gap-4 rounded-xl border border-brand-cream-border bg-brand-cream px-5 py-5">
          <ShoppingBag className="mt-1 size-6 shrink-0 text-brand-green" />
          <div>
            <h3 className="font-sans text-base font-bold text-brand-teal">
              Collect your race pack
            </h3>
            <p className="mt-1 font-sans text-sm text-gray-500">
              Venue and hours to be confirmed.
            </p>
          </div>
        </RevealItem>

        <RevealItem className="flex items-start gap-4 rounded-xl border border-brand-cream-border bg-brand-cream px-5 py-5">
          <MapPin className="mt-1 size-6 shrink-0 text-brand-green" />
          <div>
            <h3 className="font-sans text-base font-bold text-brand-teal">
              Get to the start
            </h3>
            <p className="mt-1 font-sans text-sm text-gray-500">
              Eko Atlantic · 10 January 2027
            </p>
            <a
              href={EKO_ATLANTIC_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-sans text-sm font-semibold text-brand-green underline underline-offset-2"
            >
              View on map
            </a>
          </div>
        </RevealItem>
      </RevealGroup>

      <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4">
          {RACE_WEEKEND_TIMELINE.map((point) => (
            <div key={point.id} className="text-center sm:text-left">
              <div className="font-heading text-lg font-extrabold text-brand-teal sm:text-xl">
                {point.time}
              </div>
              <div className="font-sans text-xs text-gray-500">
                {point.label}
              </div>
            </div>
          ))}
        </div>
        <span className="font-mono text-[11px] tracking-wide text-gray-400 uppercase">
          All times WAT
        </span>
      </Reveal>
    </div>
  );
}
