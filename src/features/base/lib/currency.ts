export type Currency = "NGN" | "USD";

// Buffer applied on top of the fetched rate when converting to USD —
// guards against FX slippage between quote and settlement, and against
// card-processing fees that only apply to the international/USD charge.
// NGN riders pay the exact face-value price; this only ever affects the
// derived USD figure, both on display and at checkout, since both share
// this one function.
const FX_MARKUP = 0.02;

// `rate` is always NGN per 1 USD — amountNgn is the one ground-truth
// figure everywhere in the app (cart totals, fee config, Sheet rows);
// this never mutates it, only derives a display/charge amount from it.
export function convertAmount(
  amountNgn: number,
  currency: Currency,
  rate: number,
): number {
  if (currency === "NGN") return amountNgn;
  return Math.round((amountNgn / rate) * (1 + FX_MARKUP) * 100) / 100;
}

export function formatMoney(amount: number, currency: Currency): string {
  if (currency === "USD") {
    return `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `₦${amount.toLocaleString("en-NG")}`;
}
