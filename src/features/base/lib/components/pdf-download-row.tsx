import { Download, FileText } from "lucide-react";

// Full-width bordered row (icon · label · download icon) — the shared
// visual style for every PDF download across the site, so /rider-
// information and /prizes present an identical list even though their
// content differs.
export function PdfDownloadRow({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      download
      className="flex items-center justify-between gap-3 rounded-xl border border-brand-cream-border bg-white px-5 py-4 transition-colors hover:border-brand-green"
    >
      <span className="flex items-center gap-3">
        <FileText className="size-5 shrink-0 text-brand-green" />
        <span className="font-sans text-sm font-semibold text-brand-teal">
          {label}
        </span>
      </span>
      <Download className="size-4 shrink-0 text-gray-400" />
    </a>
  );
}
