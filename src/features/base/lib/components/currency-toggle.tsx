"use client";

import { cn } from "@/lib/utils";
import { useCurrency } from "../client/use-currency";

// Visually matches the variant-picker pills in
// shop/components/product-detail-sheet.tsx so this reads as the same
// kind of control wherever it shows up (next to a fee box, a cart
// total, etc.) rather than a one-off.
export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="inline-flex gap-1 rounded-full border border-brand-cream-border bg-white p-1">
      {(["NGN", "USD"] as const).map((option) => {
        const active = currency === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setCurrency(option)}
            className={cn(
              "rounded-full px-3 py-1 font-sans text-xs font-semibold",
              active
                ? "bg-brand-green text-white"
                : "text-gray-500 hover:text-brand-teal",
            )}
          >
            {option === "NGN" ? "₦ NGN" : "$ USD"}
          </button>
        );
      })}
    </div>
  );
}
