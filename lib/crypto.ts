export interface CryptoPaper {
  first_trade: string;
  last_day: string;
  days: number;
  dates: string[];
  growth: number[];
  btc: number[];
  holdings: Record<string, number>;
  next_trade: string;
  worst_fall?: number;
}

/** Reads the daily crypto paper log, which sits next to results.json in the pipeline repository. */
export async function getCryptoPaper(): Promise<CryptoPaper | null> {
  const url = process.env.RESULTS_URL;
  if (!url) return null;
  try {
    const res = await fetch(url.replace(/[^/]+$/, "crypto_paper.json"), { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = (await res.json()) as CryptoPaper;
    return typeof data?.days === "number" ? data : null;
  } catch {
    return null;
  }
}
