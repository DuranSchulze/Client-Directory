"use client";

import { useState } from "react";
import { Calendar, Inbox, Lock, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { Pill, STAGE_LABEL, type PillTone } from "@/components/shared/pills";
import type { Activity } from "@/lib/api-types";
import type { PaymentBasis } from "@/lib/candidate-types";
import { DASH, day, money } from "@/lib/format";
import { cn } from "@/lib/utils";
import { currencyTotals, groupChecks, isConfirmedPayment, paymentTotals } from "@/lib/ui-helpers";
import { Section } from "./client-sheet";
import { Conversations, EVENT } from "@/components/shared/conversations";

// Same labels and tones as the Scraper's review badges (components/review/badges.tsx).
const BASIS: Record<PaymentBasis, { label: string; tone: PillTone }> = {
  stated: { label: "Stated in payment", tone: "success" },
  invoice: { label: "From invoice; confirm", tone: "warning" },
  unknown: { label: "Amount unknown", tone: "warning" },
  manual: { label: "Entered by reviewer", tone: "neutral" },
};

const VIEWS = [
  { id: "conversations", label: "Conversations" },
  { id: "payments", label: "Payments" },
  { id: "stages", label: "Stages" },
  { id: "checks", label: "Needs check" },
] as const;
type View = (typeof VIEWS)[number]["id"];

export function ActivityTab({ activity: a }: { activity: Activity }) {
  const [view, setView] = useState<View>("conversations");
  if (a.candidates.length === 0) {
    return <EmptyState icon={Inbox} title="No Gmail conversations match these contacts."
      description="Scraper conversations appear here, reviewed or not, when one of their emails is on this client's contacts." />;
  }
  const totals = paymentTotals(a.payments);
  const confirmedTotals = paymentTotals(a.payments.filter(isConfirmedPayment));
  const invoicedTotals = currencyTotals(a.amounts.filter((x) => x.stage === "invoiced"));
  const hasUnconfirmed = a.payments.some((p) => !isConfirmedPayment(p));
  const checkCount = a.needsCheck.length;
  const visibleViews = checkCount > 0 ? VIEWS : VIEWS.filter((v) => v.id !== "checks");
  return (
    <div>
      <div role="tablist" aria-label="Activity views" className="mb-4 flex gap-1 rounded-xl border border-border bg-card p-1 shadow-(--fp-shadow-1)">
        {visibleViews.map((v) => (
          <button key={v.id} role="tab" type="button" aria-selected={view === v.id} onClick={() => setView(v.id)}
            className={cn("inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/30",
              view === v.id ? "bg-accent font-semibold text-foreground" : "text-muted-foreground hover:bg-lift/60 hover:text-foreground")}>
            <span>{v.label}</span>
            {v.id === "checks" && checkCount > 0 && (
              <span className="rounded-full bg-(--fp-yellow-50) px-1.5 py-px text-[11px] font-semibold text-(--fp-warning) tabular-nums">
                {checkCount}
              </span>
            )}
          </button>
        ))}
      </div>
      {view === "conversations" && <>
        <dl className="mb-4 grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-4 text-sm shadow-(--fp-shadow-1) sm:grid-cols-4 sm:p-5">
          <div><dt className="text-xs font-medium text-muted-foreground">Stage</dt><dd className="mt-1.5">{a.summary.stage ? <Pill tone="brand">{STAGE_LABEL[a.summary.stage]}</Pill> : DASH}</dd></div>
          <div><dt className="text-xs font-medium text-muted-foreground">Messages</dt><dd className="mt-1.5 font-semibold tabular-nums">{a.summary.messages.toLocaleString()}</dd></div>
          <div>
            <dt className="flex items-center gap-1 text-xs font-medium text-muted-foreground"><Calendar aria-hidden className="size-3 text-primary" />First contact</dt>
            <dd className="mt-1.5 inline-flex items-center rounded-md bg-(--fp-blue-50) px-2 py-0.5 text-xs font-semibold text-(--fp-blue-dark) tabular-nums">{day(a.summary.firstContact)}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-xs font-medium text-muted-foreground"><Calendar aria-hidden className="size-3 text-primary" />Last contact</dt>
            <dd className="mt-1.5 inline-flex items-center rounded-md bg-(--fp-blue-50) px-2 py-0.5 text-xs font-semibold text-(--fp-blue-dark) tabular-nums">{day(a.summary.lastContact)}</dd>
          </div>
        </dl>
        <Conversations items={a.timeline.items} truncated={a.timeline.truncated} cardClassName="bg-card hover:bg-lift" />
      </>}
      {view === "payments" && <>
      <dl className="mb-4 grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-4 text-sm shadow-(--fp-shadow-1) sm:grid-cols-3 sm:p-5">
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">Confirmed paid</dt>
          <dd className="mt-1 flex flex-col font-bold text-success tabular-nums">
            {confirmedTotals.length ? confirmedTotals.map((t) => <span key={t.currency ?? "unknown"}>{money({ amount: t.amount, currency: t.currency })}</span>) : <span className="text-foreground">{DASH}</span>}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">Total invoiced</dt>
          <dd className="mt-1 flex flex-col font-bold tabular-nums">
            {invoicedTotals.length ? invoicedTotals.map((t) => <span key={t.currency ?? "unknown"}>{money({ amount: t.amount, currency: t.currency })}</span>) : DASH}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] font-semibold text-muted-foreground">Payments</dt>
          <dd className="mt-1 font-semibold tabular-nums">{a.payments.length}</dd>
        </div>
      </dl>
      <Section title="Payments">
        {a.payments.length === 0 ? <p className="text-sm text-muted-foreground">No verified payments.</p> : (
          <div>
            <ul className="flex flex-col gap-1.5">
              {a.payments.map((p, i) => {
                const needsConfirm = !isConfirmedPayment(p);
                return (
                  <li key={i} className={cn("flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm",
                    needsConfirm ? "bg-(--fp-yellow-50)" : "bg-sunk")}>
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-muted-foreground tabular-nums whitespace-nowrap">{day(p.date)}</span>
                      <Pill tone={BASIS[p.basis].tone}>{BASIS[p.basis].label}</Pill>
                    </div>
                    <span className="shrink-0 font-semibold tabular-nums whitespace-nowrap">{money(p)}</span>
                  </li>
                );
              })}
            </ul>
            {(confirmedTotals.length > 0 || totals.length > 0) && (
              <div className="mt-3 flex flex-col gap-1.5 px-1 pt-1 text-sm">
                {hasUnconfirmed && confirmedTotals.map((t) => (
                  <div key={`confirmed-${t.currency ?? "unknown"}`} className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-muted-foreground">{confirmedTotals.length > 1 ? `Confirmed paid (${t.currency ?? "unknown"})` : "Confirmed paid"}</span>
                    <span className="font-bold text-success tabular-nums whitespace-nowrap">{money({ amount: t.amount, currency: t.currency })}</span>
                  </div>
                ))}
                {totals.map((t) => (
                  <div key={t.currency ?? "unknown"} className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-muted-foreground">{totals.length > 1 ? `Total ${t.currency ?? "(currency unknown)"}` : "Total"}</span>
                    <span className="font-bold tabular-nums whitespace-nowrap">{money({ amount: t.amount, currency: t.currency })}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Section>
      <Section title="Quotes & invoices">
        {a.amounts.length === 0 ? <p className="text-sm text-muted-foreground">None on record.</p> : (
          <div>
            <ul className="flex flex-col gap-1.5">
              {a.amounts.map((x, i) => (
                <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-sunk px-3.5 py-2.5 text-sm">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                    <Pill tone={x.stage === "quoted" ? "info" : "warning"}>{x.stage === "quoted" ? "Quote" : "Invoice"}</Pill>
                    <span className="text-muted-foreground tabular-nums whitespace-nowrap">{day(x.date)}</span>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums whitespace-nowrap">{money(x)}</span>
                </li>
              ))}
            </ul>
            {invoicedTotals.length > 0 && (
              <div className="mt-3 flex flex-col gap-1 px-1 pt-1 text-sm">
                {invoicedTotals.map((t) => (
                  <div key={t.currency ?? "unknown"} className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-muted-foreground">{invoicedTotals.length > 1 ? `Total invoiced (${t.currency ?? "unknown"})` : "Total invoiced"}</span>
                    <span className="font-bold tabular-nums whitespace-nowrap">{money({ amount: t.amount, currency: t.currency })}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Section>
      </>}
      {view === "stages" && <StageTally items={a.timeline.items} current={a.stage} />}
      {view === "checks" && <NeedsCheck list={a.needsCheck} />}
      <p className="mt-3 mb-0 flex items-center gap-2 px-1 text-xs text-muted-foreground"><Lock aria-hidden className="size-3.5 shrink-0" />Read-only. Includes conversations not yet reviewed in the Scraper.</p>
    </div>
  );
}

function NeedsCheck({ list }: { list: string[] }) {
  const [all, setAll] = useState(true);
  if (list.length === 0) return <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">No items need checking.</p>;
  const groups = groupChecks(list);
  const shown = all ? groups : groups.slice(0, 6);
  return (
    <Section title="Needs check" action={<span className="text-xs font-semibold text-warning tabular-nums">{list.length} {list.length === 1 ? "item" : "items"}</span>}>
      <ul className="flex flex-col gap-1.5">
        {shown.map((g) => (
          <li key={g.reason} className="flex items-start gap-3 rounded-lg bg-(--fp-yellow-50) px-3.5 py-2.5 text-sm">
            <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-warning" />
            <span className="min-w-0 flex-1">
              <span className="block">{g.reason}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                <b className="font-semibold text-foreground">{g.count}×</b>{g.latest && <> · latest {day(g.latest)}</>}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {groups.length > 4 && (
        <Button variant="link" size="sm" className="mt-2 px-1" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${groups.length} reasons`}
        </Button>
      )}
    </Section>
  );
}

/** A client has many threads, so stages overlap in time. Count messages per stage, not a sequence. */
function StageTally({ items, current }: { items: Activity["timeline"]["items"]; current: Activity["stage"] }) {
  const rows = Object.keys(EVENT).map((k) => {
    const hits = items.filter((t) => t.stage === k);
    const dates = hits.map((t) => t.date).filter((d): d is string => !!d).sort();
    return { k, count: hits.length, first: dates[0] ?? null, last: dates[dates.length - 1] ?? null };
  }).filter((r) => r.count > 0);
  return (
    <Section title="Messages by stage">
      <p className="mb-3 text-xs text-muted-foreground">Clients run several threads at once, so stages overlap in time. Counts cover every conversation.</p>
      {rows.length === 0 ? <p className="text-sm text-muted-foreground">No staged messages.</p> : (
        <ul className="flex flex-col gap-1.5">
          {rows.map((r) => (
            <li key={r.k} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-sunk px-3.5 py-2.5 text-sm">
              <Pill tone={EVENT[r.k].tone}>{EVENT[r.k].label}</Pill>
              <span className="font-semibold tabular-nums">{r.count}</span>
              <span className="ml-auto text-xs text-muted-foreground tabular-nums">{r.first === r.last ? day(r.first) : `${day(r.first)} to ${day(r.last)}`}</span>
            </li>
          ))}
        </ul>
      )}
      {current && <p className="mt-3 text-xs text-muted-foreground">Furthest stage reached: <b className="text-foreground">{STAGE_LABEL[current]}</b></p>}
    </Section>
  );
}
