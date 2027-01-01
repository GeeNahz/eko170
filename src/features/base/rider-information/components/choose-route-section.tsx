import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { RACE_OPTION_CARDS } from "../../routes/constants";
import { SectionHeading } from "./section-heading";

// The exact subtitle wording the brief dictated ("170 km Gran Fondo —
// competitive race", "94.5 km Medio Fondo — community ride") — matches
// the Race Rules PDF's own distance-status table, not RACE_OPTION_CARDS'
// promotional tags (which describe audience, not competitive status).
const ROUTE_STATUS: Record<string, string> = {
  "race-option-170": "Competitive race",
  "race-option-70": "Community ride",
};

// A purely navigational pair of links into the existing /routes/170
// and /routes/70 pages (map, GPX download, turnaround, cut-offs, aid
// stations already live there) — deliberately not the shared
// RaceOptionCard used on Home/Discover, since that card's footer links
// to registration, not the route page itself, which doesn't fit a
// page whose whole point is "open the route page."
export function ChooseRouteSection() {
  return (
    <div>
      <SectionHeading number="02" title="Choose your route" />

      <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {RACE_OPTION_CARDS.map((card) => (
          <RevealItem key={card.id}>
            <Link
              href={card.href}
              className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-brand-cream-border bg-white px-5 py-5 transition-colors hover:border-brand-green"
            >
              <div>
                <div className="font-heading text-2xl font-black text-brand-teal italic">
                  {card.distanceValue}
                  <span className="text-base font-extrabold not-italic">
                    {" "}
                    {card.distanceSuffix}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-extrabold text-brand-teal uppercase">
                  {card.title}
                </h3>
                <p className="mt-1 font-sans text-sm text-gray-500">
                  {ROUTE_STATUS[card.id]}
                </p>
              </div>
              <div className="flex items-center gap-2 font-sans text-sm font-semibold text-brand-green">
                View route
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
