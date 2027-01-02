import { Reveal } from "@/components/motion/reveal";
import { PdfDownloadRow } from "../../lib/components/pdf-download-row";
import { DOWNLOAD_ITEMS } from "../constants";
import { SectionHeading } from "./section-heading";

export function DownloadsSection() {
  return (
    <div>
      <SectionHeading number="05" title="Downloads" />
      <Reveal className="flex flex-col gap-3">
        {DOWNLOAD_ITEMS.map((item) => (
          <PdfDownloadRow key={item.href} href={item.href} label={item.label} />
        ))}
      </Reveal>
    </div>
  );
}
