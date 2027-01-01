import type { PrizeTable } from "../types";

export function PrizeTableView({ table }: { table: PrizeTable }) {
  return (
    <div>
      <h3 className="font-heading mb-3 text-xl font-extrabold text-brand-teal uppercase">
        {table.title}
      </h3>
      <div className="overflow-x-auto rounded-xl border border-brand-cream-border">
        <table className="w-full min-w-max border-collapse text-left">
          <thead>
            <tr className="bg-brand-cream">
              <th className="px-4 py-3 font-sans text-[11px] font-semibold tracking-wide text-gray-500 uppercase">
                Position
              </th>
              <th className="px-4 py-3 font-sans text-[11px] font-semibold tracking-wide text-gray-500 uppercase">
                {table.columnALabel}
              </th>
              <th className="px-4 py-3 font-sans text-[11px] font-semibold tracking-wide text-gray-500 uppercase">
                {table.columnBLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => {
              const isTotal = row.position === "Total";
              return (
                <tr
                  key={row.position}
                  className={
                    isTotal
                      ? "border-t-2 border-brand-teal bg-brand-cream/60"
                      : "border-t border-brand-cream-border"
                  }
                >
                  <td className="px-4 py-3 font-sans text-sm font-semibold text-brand-teal">
                    {row.position}
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-gray-600">
                    {row.columnA}
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-gray-600">
                    {row.columnB}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
