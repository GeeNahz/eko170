import { ChecklistSection } from "./checklist-section";
import { ChooseRouteSection } from "./choose-route-section";
import { DownloadsSection } from "./downloads-section";
import { MedalsPrizesSection } from "./medals-prizes-section";
import { RaceWeekendSection } from "./race-weekend-section";

export function RiderInformationContent() {
  return (
    <div className="overflow-hidden bg-white px-5 pt-10 pb-11 sm:mx-4 sm:mt-4 sm:rounded-[22px] sm:px-10 sm:py-20">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-14">
        <RaceWeekendSection />
        <ChooseRouteSection />
        <ChecklistSection />
        <MedalsPrizesSection />
        <DownloadsSection />
      </div>
    </div>
  );
}
