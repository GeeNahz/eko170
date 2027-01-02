import type { Metadata } from "next";
import { RiderInformationContent } from "@/features/base/rider-information/components/rider-information-content";
import { RiderInformationHero } from "@/features/base/rider-information/components/rider-information-hero";

export const metadata: Metadata = {
  title: "Rider Information — EKO170",
  description:
    "Race-weekend schedule, route links, rider checklist, medals and prizes, and official downloads for EKO170 2027 riders on either distance.",
};

export default function RiderInformationPage() {
  return (
    <>
      <RiderInformationHero />
      <RiderInformationContent />
    </>
  );
}
