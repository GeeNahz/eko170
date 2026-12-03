"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Currency } from "../currency";
import {
  getCurrency,
  getServerCurrency,
  setCurrency as persistCurrency,
  subscribeCurrency,
} from "./currency-store";

const FALLBACK_RATE = 1410;

// No Context needed — useSyncExternalStore already shares the
// persisted choice across every component that calls this hook, same
// as the route-vote widget. `rate` is plain component state (not
// synced/SSR-sensitive the way the currency choice is): it starts at
// the fallback and resolves once /api/v1/fx-rate responds, so nothing
// ever shows a blank price while loading.
export function useCurrency() {
  const currency = useSyncExternalStore(
    subscribeCurrency,
    getCurrency,
    getServerCurrency,
  );
  const [rate, setRate] = useState(FALLBACK_RATE);

  useEffect(() => {
    fetch("/api/v1/fx-rate")
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.rate === "number") setRate(data.rate);
      })
      .catch(() => {
        // Keep the fallback rate — never block the page on this.
      });
  }, []);

  return { currency, setCurrency: persistCurrency, rate } as {
    currency: Currency;
    setCurrency: (currency: Currency) => void;
    rate: number;
  };
}
