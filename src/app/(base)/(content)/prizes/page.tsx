import type { Metadata } from "next";
import { PrizesContent } from "@/features/base/prizes/components/prizes-content";
import { PrizesHero } from "@/features/base/prizes/components/prizes-hero";

export const metadata: Metadata = {
  title: "Prizes & Awards — EKO170",
  description:
    "EKO170 2027's ₦15,500,000 prize schedule — Open, Junior, and KOM/QOM prize amounts for the 170 km Gran Fondo.",
};

export default function PrizesPage() {
  return (
    <>
      <PrizesHero />
      <PrizesContent />
    </>
  );
}
