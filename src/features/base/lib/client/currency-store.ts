"use client";

import type { Currency } from "../currency";

// Same external-store + useSyncExternalStore shape as
// home/route-vote/lib/vote-store.ts, and for the same reason: reading
// localStorage inside an effect either mismatches SSR output or trips
// the react-hooks/set-state-in-effect lint rule. useSyncExternalStore
// is the sanctioned way to read a browser-only source without either
// problem.
const CURRENCY_STORAGE_KEY = "eko170-currency";

let listeners: (() => void)[] = [];

export function getCurrency(): Currency {
  if (typeof window === "undefined") return "NGN";
  try {
    const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    return stored === "USD" ? "USD" : "NGN";
  } catch {
    return "NGN";
  }
}

export function getServerCurrency(): Currency {
  return "NGN";
}

export function setCurrency(currency: Currency): void {
  try {
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {
    // best-effort only — a failed write just means the preference
    // doesn't survive a reload
  }
  for (const listener of listeners) listener();
}

export function subscribeCurrency(callback: () => void): () => void {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((l) => l !== callback);
  };
}
