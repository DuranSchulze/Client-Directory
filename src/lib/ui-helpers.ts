import type { Payment } from "./candidate-types";

/** Totals kept per currency: amounts in different currencies are never added together. Unknown currency stays its own bucket. */
export function currencyTotals(items: { amount: number | null; currency: string | null }[]): { currency: string | null; amount: number }[] {
  const totals = new Map<string | null, number>();
  for (const item of items) {
    if (item.amount === null) continue;
    const key = item.currency?.trim().toUpperCase() || null;
    totals.set(key, (totals.get(key) ?? 0) + item.amount);
  }
  return [...totals].map(([currency, amount]) => ({ currency, amount }));
}

export function paymentTotals(payments: Payment[]): { currency: string | null; amount: number }[] {
  return currencyTotals(payments);
}

export const isConfirmedPayment = (p: Pick<Payment, "basis">) => p.basis === "stated" || p.basis === "manual";

/** Enter/Space opens a row only when the row itself has focus; a nested button or link keeps its own keyboard action. */
export const rowKeyActivates = (e: { key: string; target: unknown; currentTarget: unknown }) =>
  (e.key === "Enter" || e.key === " ") && e.target === e.currentTarget;

/** Seconds left on a reveal, from an absolute expiry, so a suspended or throttled tab still masks on time. */
export const revealSecondsLeft = (expiresAt: number, now = Date.now()) => Math.max(0, Math.ceil((expiresAt - now) / 1000));

/** Scraper repeats a needs-check reason per thread with its date; group by the text without the date. */
export function groupChecks(list: string[]): { reason: string; count: number; latest: string | null }[] {
  const m = new Map<string, { reason: string; count: number; latest: string | null }>();
  for (const r of list) {
    const reason = r.replace(/\s*\(\d{4}-\d{2}-\d{2}\)| on \d{4}-\d{2}-\d{2}/g, "");
    const date = r.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? null;
    const g = m.get(reason) ?? { reason, count: 0, latest: null };
    g.count += 1;
    if (date && (!g.latest || date > g.latest)) g.latest = date;
    m.set(reason, g);
  }
  return [...m.values()].sort((a, b) => b.count - a.count);
}
