"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { rawItemBodyQuery } from "@/lib/api/queries";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Pill, type PillTone } from "@/components/shared/pills";
import type { TimelineItem } from "@/lib/candidate-types";
import { DASH, money, stamp } from "@/lib/format";
import { cn } from "@/lib/utils";

export const EVENT: Record<string, { label: string; tone: PillTone }> = {
  inquiry: { label: "Inquiry", tone: "neutral" },
  quoted: { label: "Quote sent", tone: "info" },
  invoiced: { label: "Invoice sent", tone: "warning" },
  paid: { label: "Paid", tone: "success" },
  payment_claim: { label: "Client payment message", tone: "success" },
  payment_screenshot: { label: "Client image", tone: "success" },
  payment_confirmed: { label: "Payment confirmed", tone: "success" },
};

const PAGE = 20;
// Scraper stores the first 200 characters of each message (Scraper merge.py).
const SNIPPET_CAP = 200;
// Snippet is "Subject — body", trimmed by the Scraper, so an empty half leaves a bare separator at an end.
export const split = (t: Pick<TimelineItem, "snippet">) => {
  const s = t.snippet ?? "";
  // Strip only the separator; the body keeps its stored whitespace.
  if (/^—(?:\s|$)/.test(s)) return { subject: "", body: s.slice(2).trimEnd() };
  const cut = s.indexOf(" — ");
  if (cut <= 0 && /\s—$/.test(s)) return { subject: s.slice(0, -1).trim(), body: "" };
  return { subject: cut > 0 ? s.slice(0, cut).trim() : "", body: (cut > 0 ? s.slice(cut + 3) : s).trimEnd() };
};
// Stored email text keeps CRLF, trailing spaces and long blank runs from signatures; tidy for reading.
export const tidy = (s: string) => s.replace(/\r\n?/g, "\n").replace(/[ \t ]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
// Quoted history or a legal footer starts at one of these lines; everything from there folds away.
const QUOTE = /^(?:From: .+|On .+wrote:|-{2,} ?Original Message ?-{2,}|_{8,}|This (?:e-?mail|message)\b.{0,120}\b(?:confidential|intended)\b.*|CONFIDENTIAL\w*\b.*)$/im;
const Paragraphs = ({ text, className }: { text: string; className?: string }) => (
  <div className={cn("max-w-[68ch] space-y-3 leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]", className)}>
    {text.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
  </div>
);
export const splitQuoted = (s: string) => {
  const at = s.search(QUOTE);
  return at > 0 ? { reply: s.slice(0, at).trim(), earlier: s.slice(at).trim() } : { reply: s, earlier: "" };
};
const mailboxesOf = (t: TimelineItem) => (t.mailboxes ?? [t.mailbox]).filter(Boolean);
const month = (d: string | null) => (d && Number.isFinite(Date.parse(d)) ? new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "Asia/Manila" }) : "Undated");

function ConversationDetail({ t }: { t: TimelineItem }) {
  const { subject, body } = split(t);
  const ev = EVENT[t.stage] ?? { label: t.stage, tone: "neutral" as PillTone };
  const when = stamp(t.date);
  const boxes = mailboxesOf(t);
  const full = useQuery({ ...rawItemBodyQuery(t.raw_item_id), enabled: (t.snippet?.length ?? 0) >= SNIPPET_CAP });
  const { reply, earlier } = splitQuoted(tidy(full.data?.trim() || body));
  return (
    <>
      <DialogHeader className="gap-1.5 px-5 pt-5 pb-4">
        <DialogTitle className="pr-8 text-[15px] leading-snug font-semibold break-words">{subject || "No subject"}</DialogTitle>
        <DialogDescription className="flex flex-wrap items-center gap-x-2 gap-y-1.5 tabular-nums">
          <span>{when}</span>
          <Pill tone={ev.tone}>{ev.label}</Pill>
          {t.amounts.map((m, j) => <span key={j} className="font-semibold text-foreground">{money(m)}</span>)}
        </DialogDescription>
        <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
          <dt className="text-muted-foreground">{boxes.length > 1 ? "Mailboxes" : "Mailbox"}</dt>
          <dd className="min-w-0 break-words">{boxes.length ? boxes.join(", ") : DASH}</dd>
          {t.department && <><dt className="text-muted-foreground">Department</dt><dd className="min-w-0 break-words">{t.department}</dd></>}
        </dl>
        {full.isPending && full.fetchStatus !== "idle" && <p className="text-xs text-muted-foreground">Loading the full message…</p>}
        {full.isError && <p className="text-xs text-muted-foreground">Couldn’t load the full message. Showing the first {SNIPPET_CAP} characters.</p>}
      </DialogHeader>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-sunk px-5 py-4">
        <Paragraphs text={reply || DASH} className="text-[13.5px]" />
        {earlier && (
          <details className="group mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-1 -mx-2 text-xs font-semibold text-muted-foreground outline-none hover:bg-lift hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 transition-transform group-open:rotate-90 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
              <span className="group-open:hidden">Show quoted text</span><span className="hidden group-open:inline">Hide quoted text</span>
            </summary>
            <Paragraphs text={earlier} className="mt-2 text-[13px] text-muted-foreground" />
          </details>
        )}
      </div>
    </>
  );
}

/** Newest first, grouped by month. Snippet is "Subject — body"; the subject leads. */
export function Conversations({ items, truncated, title = "Recent conversations", cardClassName }: { items: TimelineItem[]; truncated: boolean; title?: string; cardClassName?: string }) {
  const [shown, setShown] = useState(PAGE);
  // Keep the last item after closing so the dialog doesn't go blank during its exit animation.
  const [open, setOpen] = useState<TimelineItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  if (items.length === 0) return <p className="rounded-2xl bg-card p-4 text-sm text-muted-foreground">No staged messages.</p>;
  const sorted = [...items].reverse().slice(0, shown);
  const groups: { label: string; rows: typeof sorted }[] = [];
  for (const t of sorted) {
    const label = month(t.date);
    const g = groups[groups.length - 1];
    if (g?.label === label) g.rows.push(t); else groups.push({ label, rows: [t] });
  }
  return (
    <div>
      <h3 className="mb-2.5 px-1 text-[13px] font-semibold text-muted-foreground">{title} ({Math.min(shown, items.length)} of {items.length}{truncated ? "; older messages not loaded" : ""})</h3>
      {groups.map((g) => (
        <section key={g.label} className="mb-4">
          <h4 className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{g.label}</h4>
          <ol className="flex flex-col gap-2">
            {g.rows.map((t, i) => {
              const ev = EVENT[t.stage] ?? { label: t.stage, tone: "neutral" as PillTone };
              const { subject, body } = split(t);
              return (
                <li key={`${t.raw_item_id}-${i}`}>
                  <button type="button" onClick={() => { setOpen(t); setIsOpen(true); }} aria-haspopup="dialog"
                    className={cn("flex w-full gap-3 rounded-2xl px-4 py-3 text-left outline-none transition-[background-color,transform] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                      cardClassName ?? "bg-sunk hover:bg-lift dark:bg-accent/60 dark:hover:bg-accent")}>
                  <span className="w-12 shrink-0 pt-0.5 text-xs font-semibold text-muted-foreground tabular-nums">{t.date ? new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" }) : DASH}</span>
                  <div className="min-w-0 flex-1">
                    {subject && <p className="text-[13px] font-semibold break-words">{subject}</p>}
                    {body && <p className={cn("line-clamp-2 text-[13px] break-words", subject ? "mt-0.5 text-muted-foreground" : "text-foreground")}>{body}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                      <Pill tone={ev.tone}>{ev.label}</Pill>
                      {t.amounts.map((m, j) => <span key={j} className="font-semibold text-foreground tabular-nums">{money(m)}</span>)}
                      {[t.department, ...mailboxesOf(t)].filter(Boolean).length > 0 && <span className="min-w-0 break-words">{[t.department, mailboxesOf(t).join(", ")].filter(Boolean).join(" · ")}</span>}
                    </div>
                  </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      {shown < items.length && <Button variant="secondary" size="sm" onClick={() => setShown((n) => n + PAGE)}>Show older ({items.length - shown})</Button>}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="flex max-h-[min(calc(100dvh-2rem),46rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl">
          {open && <ConversationDetail t={open} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

