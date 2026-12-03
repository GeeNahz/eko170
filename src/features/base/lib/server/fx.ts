import "server-only";
import axios from "axios";
import { EXCHANGE_RATE_API_KEY } from "../constants";

const EXCHANGE_RATE_API_BASE = "https://v6.exchangerate-api.com/v6";

// Their own data refreshes once/day and the free tier caps at ~1500
// req/month — 12h keeps us well inside both while still catching that
// daily refresh within half a day.
const CACHE_TTL_MS = 12 * 60 * 60 * 1000;

const FALLBACK_RATE = 1410;

const cache = new Map<string, { rate: number; fetchedAt: number }>();

// General pair-conversion primitive (base -> target), not hardcoded to
// USD/NGN — ExchangeRate-API supports direct pairs (e.g. NGN -> GHS)
// without routing through USD, which is the whole reason this
// provider was chosen over one that only offers a base-currency table.
// A future currency just calls this with a different pair; no new
// plumbing needed.
export async function getConversionRate(
  base: string,
  target: string,
): Promise<number> {
  const key = `${base}_${target}`;
  const cached = cache.get(key);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.rate;
  }

  if (!EXCHANGE_RATE_API_KEY) {
    console.warn(
      "[fx] EXCHANGE_RATE_API_KEY is not set — using fallback rate",
      { base, target },
    );
    return cached?.rate ?? FALLBACK_RATE;
  }

  try {
    const response = await axios.get(
      `${EXCHANGE_RATE_API_BASE}/${EXCHANGE_RATE_API_KEY}/pair/${base}/${target}`,
    );
    const data = response.data;
    if (data?.result !== "success" || typeof data.conversion_rate !== "number") {
      throw new Error(`Unexpected response: ${JSON.stringify(data)}`);
    }
    cache.set(key, { rate: data.conversion_rate, fetchedAt: Date.now() });
    return data.conversion_rate;
  } catch (error) {
    console.warn("[fx] rate lookup failed — using fallback rate", {
      base,
      target,
      error,
    });
    return cached?.rate ?? FALLBACK_RATE;
  }
}

// The one rate the app actually needs today — NGN per 1 USD.
export async function getUsdToNgnRate(): Promise<number> {
  return getConversionRate("USD", "NGN");
}
