"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { CartItem, CartItemSelection, ShopProduct, SizeGuide } from "../types";
import { groupGuides, stockKey, variantLabel } from "../lib/size-guides";
import { convertAmount, formatMoney } from "../../lib/currency";
import { useCurrency } from "../../lib/client/use-currency";

function DetailBody({
  product,
  onAddToCart,
  onBuyNow,
  hasEmailAccess,
  noEmailAccessMessage,
  singleAction,
  singleActionLabel,
  stock,
}: {
  product: ShopProduct;
  onAddToCart: (item: CartItem) => void;
  onBuyNow?: (item: CartItem) => void;
  hasEmailAccess: boolean;
  noEmailAccessMessage: string;
  singleAction: boolean;
  singleActionLabel: string;
  stock?: Record<string, number> | null;
}) {
  const { currency, rate } = useCurrency();
  const price = formatMoney(
    convertAmount(product.priceValue, currency, rate),
    currency,
  );
  const savings =
    product.savingsValue !== undefined
      ? `Save ${formatMoney(
          convertAmount(product.savingsValue, currency, rate),
          currency,
        )} vs buying separately`
      : undefined;

  const guideGroups = useMemo(() => groupGuides(product.sizeGuides), [product]);

  // One active guide per group (for alternatives, which guide is
  // picked) plus one chosen size per group.
  const [activeGuide, setActiveGuide] = useState<Record<string, SizeGuide>>(
    () => Object.fromEntries(guideGroups.map((g) => [g.key, g.options[0]])),
  );
  const [size, setSize] = useState<Record<string, string>>({});

  // Resets selections when the product changes — adjusted during
  // render (React's documented pattern for "resetting state when a
  // prop changes") rather than in an effect, since setState inside an
  // effect body causes an extra, avoidable render pass.
  const [prevGuideGroups, setPrevGuideGroups] = useState(guideGroups);
  if (guideGroups !== prevGuideGroups) {
    setPrevGuideGroups(guideGroups);
    setActiveGuide(
      Object.fromEntries(guideGroups.map((g) => [g.key, g.options[0]])),
    );
    setSize({});
  }

  const allSelected = guideGroups.every((g) => size[g.key]);

  function buildSelections(): CartItemSelection[] {
    return guideGroups.map((g) => ({
      guideId: activeGuide[g.key].id,
      guideLabel: activeGuide[g.key].label,
      column: g.label,
      variant: variantLabel(activeGuide[g.key], g.options.length),
      size: size[g.key],
    }));
  }

  function buildItem(): CartItem {
    return {
      productId: product.id,
      name: product.name,
      priceValue: product.priceValue,
      quantity: 1,
      selections: buildSelections(),
    };
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-white uppercase">
          Mock-up
        </span>
      </div>

      {product.description && (
        <p className="font-sans text-sm leading-relaxed text-gray-500">
          {product.description}
        </p>
      )}

      <div className="flex items-baseline gap-2">
        <span className="font-sans text-lg font-semibold text-brand-green">
          {price}
        </span>
        {savings && (
          <span className="font-sans text-xs font-semibold text-brand-yellow">
            {savings}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-5">
        {guideGroups.map((group) => (
          <div key={group.key}>
            <div className="mb-2 font-mono text-[11px] tracking-wide text-gray-500 uppercase">
              {group.options.length > 1 ? group.label : group.options[0].label}
            </div>

            {group.options.length > 1 && (
              <div className="mb-2 flex flex-wrap gap-2">
                {group.options.map((option) => {
                  const optionLabel =
                    variantLabel(option, group.options.length) ?? option.label;
                  const active = activeGuide[group.key].id === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setActiveGuide((prev) => ({
                          ...prev,
                          [group.key]: option,
                        }));
                        setSize((prev) => ({ ...prev, [group.key]: "" }));
                      }}
                      className={cn(
                        "rounded-full border-2 px-4 py-1.5 font-sans text-xs font-semibold",
                        active
                          ? "border-brand-green bg-brand-green text-white"
                          : "border-brand-cream-border text-gray-600",
                      )}
                    >
                      {optionLabel}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {activeGuide[group.key].rows.map((row) => {
                const active = size[group.key] === row.size;
                const variant = variantLabel(
                  activeGuide[group.key],
                  group.options.length,
                );
                const remaining = stock?.[
                  stockKey(group.label, variant, row.size)
                ];
                const soldOut = remaining !== undefined && remaining <= 0;
                return (
                  <button
                    key={row.size}
                    type="button"
                    disabled={soldOut}
                    onClick={() =>
                      !soldOut &&
                      setSize((prev) => ({ ...prev, [group.key]: row.size }))
                    }
                    className={cn(
                      "flex min-w-10 flex-col items-center rounded-lg border-2 px-3 py-1.5 font-sans text-xs font-semibold",
                      soldOut
                        ? "cursor-not-allowed border-brand-cream-border text-gray-300"
                        : active
                          ? "border-brand-green bg-brand-green text-white"
                          : "border-brand-cream-border text-gray-600",
                    )}
                  >
                    {row.size}
                    {remaining !== undefined && (
                      <span className="font-sans text-[9px] font-normal normal-case opacity-80">
                        {soldOut ? "Sold out" : `${remaining} left`}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <Accordion className="mt-2">
              <AccordionItem value="size-guide">
                <AccordionTrigger className="py-1 font-sans text-xs font-semibold text-brand-green hover:no-underline">
                  <span className="flex items-center gap-2">
                    View size guide
                    {activeGuide[group.key].sizeSystem && (
                      <span className="rounded-full border border-brand-cream-border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wide text-gray-500 uppercase">
                        {activeGuide[group.key].sizeSystem}
                      </span>
                    )}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pt-2">
                  <div className="overflow-x-auto rounded-xl border border-brand-cream-border">
                    <table className="w-full min-w-max border-collapse text-left">
                      <thead>
                        <tr className="bg-brand-cream">
                          <th className="px-3 py-2 font-sans text-[11px] font-semibold tracking-wide text-gray-500 uppercase">
                            Size
                          </th>
                          {activeGuide[group.key].columns.map((column) => (
                            <th
                              key={column}
                              className="px-3 py-2 font-sans text-[11px] font-semibold tracking-wide text-gray-500 uppercase"
                            >
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {activeGuide[group.key].rows.map((row) => (
                          <tr
                            key={row.size}
                            className="border-t border-brand-cream-border"
                          >
                            <td className="px-3 py-2 font-sans text-xs font-semibold text-brand-teal">
                              {row.size}
                            </td>
                            {row.values.map((value, i) => (
                              <td
                                key={i}
                                className="px-3 py-2 font-sans text-xs text-gray-600"
                              >
                                {value}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {activeGuide[group.key].note && (
                    <p className="mt-2 font-sans text-[11px] leading-relaxed text-gray-400">
                      {activeGuide[group.key].note}
                    </p>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 border-t border-brand-cream-border pt-4 sm:flex-row">
        {singleAction ? (
          <button
            type="button"
            disabled={!allSelected || !hasEmailAccess}
            onClick={() => onAddToCart(buildItem())}
            className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-brand-green px-6 py-3.5 font-sans text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {singleActionLabel}
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={!allSelected || !hasEmailAccess}
              onClick={() => onAddToCart(buildItem())}
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full border-2 border-brand-green px-6 py-3.5 font-sans text-sm font-semibold text-brand-green disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add to Cart
            </button>
            <button
              type="button"
              disabled={!allSelected || !hasEmailAccess}
              onClick={() => onBuyNow?.(buildItem())}
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-brand-green px-6 py-3.5 font-sans text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Buy Now
            </button>
          </>
        )}
      </div>
      {!hasEmailAccess ? (
        <p className="-mt-3 font-sans text-xs text-gray-400">
          {noEmailAccessMessage}
        </p>
      ) : (
        !allSelected && (
          <p className="-mt-3 font-sans text-xs text-gray-400">
            Choose a size for every item above to continue.
          </p>
        )
      )}
    </div>
  );
}

type TProps = {
  product: ShopProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (item: CartItem) => void;
  onBuyNow?: (item: CartItem) => void;
  hasEmailAccess?: boolean;
  noEmailAccessMessage?: string;
  singleAction?: boolean;
  singleActionLabel?: string;
  // Remaining units keyed by stockKey(column, variant, size) — null/
  // undefined (the "shop-inventory" Sheet tab isn't configured) means
  // no stock UI renders at all, same as before this feature existed.
  stock?: Record<string, number> | null;
};

// exported
function ProductDetailSheet({
  product,
  open,
  onOpenChange,
  onAddToCart,
  onBuyNow,
  // Defaults to true so callers that never need this gate (e.g. a
  // future always-open flow) don't have to think about it — both
  // current callers pass their own value: /shop gates on the
  // ?email= link, the registration upsell gates on the form's own
  // email field.
  hasEmailAccess = true,
  noEmailAccessMessage = "Purchasing is only available via your personal EKO170 link.",
  // /shop has a real cart, so Add to Cart vs Buy Now is a meaningful
  // choice there. The registration upsell has no separate checkout
  // step — everything pays together when the form submits — so both
  // buttons would do the exact same thing; singleAction collapses
  // them into one.
  singleAction = false,
  singleActionLabel = "Add to Order",
  stock,
}: TProps) {
  // Both Dialog and Sheet portal their content to document.body, so a
  // CSS-only hidden/sm:hidden wrapper doesn't actually hide whichever
  // one isn't meant to show — they'd both render. Mount exactly one,
  // picked from the real viewport width (matches Tailwind's sm:
  // breakpoint, 640px).
  const isDesktop = useMediaQuery("(min-width: 640px)");

  if (!product) return null;

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[85vh] w-full max-w-lg overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl font-extrabold text-brand-teal uppercase">
              {product.name}
            </DialogTitle>
          </DialogHeader>
          <DetailBody
            product={product}
            onAddToCart={onAddToCart}
            onBuyNow={onBuyNow}
            hasEmailAccess={hasEmailAccess}
            noEmailAccessMessage={noEmailAccessMessage}
            singleAction={singleAction}
            singleActionLabel={singleActionLabel}
            stock={stock}
          />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="max-h-[88vh] overflow-y-auto rounded-t-2xl"
      >
        <SheetHeader>
          <SheetTitle className="font-heading text-xl font-extrabold text-brand-teal uppercase">
            {product.name}
          </SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-4">
          <DetailBody
            product={product}
            onAddToCart={onAddToCart}
            onBuyNow={onBuyNow}
            hasEmailAccess={hasEmailAccess}
            noEmailAccessMessage={noEmailAccessMessage}
            singleAction={singleAction}
            singleActionLabel={singleActionLabel}
            stock={stock}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { ProductDetailSheet };
