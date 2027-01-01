export function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="font-heading shrink-0 skew-x-[-8deg] rounded-md bg-brand-green px-3 py-1 text-sm font-black text-white">
        {number}
      </span>
      <h2 className="font-heading text-2xl font-extrabold text-brand-teal uppercase sm:text-3xl">
        {title}
      </h2>
      <span className="h-px flex-1 bg-brand-cream-border" />
    </div>
  );
}
