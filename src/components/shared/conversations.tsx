"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownLeft,
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  List,
  Search,
  X,
} from "lucide-react";
import { rawItemBodyQuery } from "@/lib/api/queries";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Pill, type PillTone } from "@/components/shared/pills";
import type { EmailDirection, TimelineItem } from "@/lib/candidate-types";
import {
  formatAddressOne,
  normalizeSubjectKey,
  parseAddresses,
  resolveDirection,
  stripReplyPrefixes,
  summarizeRecipients,
  summarizeSender,
} from "@/lib/email-headers";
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
export const tidy = (s: string) => s.replace(/\r\n?/g, "\n").replace(/[ \t\u00a0]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();

// Strip inline cid image placeholders and raw angle-bracket URLs from compact previews.
const cleanPreview = (s: string) =>
  s.replace(/\[cid:[^\]]+\](?:<[^>]+>)?/gi, "").replace(/<https?:\/\/[^>]+>/gi, "").replace(/\s{2,}/g, " ").trim();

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

const month = (d: string | null) =>
  d && Number.isFinite(Date.parse(d))
    ? new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "Asia/Manila" })
    : "Undated";

function shortDay(d: string | null) {
  if (!d || !Number.isFinite(Date.parse(d))) return DASH;
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" });
}

function shortDateTime(d: string | null) {
  if (!d || !Number.isFinite(Date.parse(d))) return DASH;
  const date = new Date(d);
  const dayPart = date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" });
  if (d.length <= 10) return dayPart;
  const timePart = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });
  return `${dayPart}, ${timePart}`;
}

function parseTime(d: string | null): number {
  if (!d) return -Infinity;
  const t = Date.parse(d);
  return Number.isFinite(t) ? t : -Infinity;
}

export type ConversationThread = {
  key: string;
  subject: string;
  items: TimelineItem[];
  latest: TimelineItem;
  inboundCount: number;
  outboundCount: number;
};

/** Group messages sharing a normalized subject into chronological threads (oldest -> newest), ordered newest thread first. */
export function groupThreads(items: TimelineItem[]): ConversationThread[] {
  const buckets = new Map<string, { subject: string; items: TimelineItem[] }>();
  for (const item of items) {
    const rawSubj = item.subject || split(item).subject;
    const norm = normalizeSubjectKey(rawSubj);
    const key = norm ? `subj:${norm}` : `raw:${item.raw_item_id}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { subject: stripReplyPrefixes(rawSubj) || rawSubj || "No subject", items: [] };
      buckets.set(key, bucket);
    } else if (rawSubj) {
      const cleaned = stripReplyPrefixes(rawSubj);
      if (cleaned && bucket.subject === "No subject") bucket.subject = cleaned;
    }
    bucket.items.push(item);
  }

  const threads: ConversationThread[] = [];
  for (const [key, bucket] of buckets) {
    const sorted = [...bucket.items].sort((a, b) => parseTime(a.date) - parseTime(b.date));
    let inboundCount = 0;
    let outboundCount = 0;
    for (const m of sorted) {
      const dir = resolveDirection(m);
      if (dir === "in") inboundCount += 1;
      else if (dir === "out") outboundCount += 1;
    }
    threads.push({
      key,
      subject: bucket.subject,
      items: sorted,
      latest: sorted[sorted.length - 1],
      inboundCount,
      outboundCount,
    });
  }

  return threads.sort((a, b) => parseTime(b.latest.date) - parseTime(a.latest.date));
}

function DirectionBadge({ direction, compact = false }: { direction: EmailDirection | null; compact?: boolean }) {
  if (direction === "in") {
    return (
      <Pill tone="info" className={cn("px-2 py-0.5 text-[11px]", compact && "px-1.5")}>
        <ArrowDownLeft aria-hidden className="size-3" />
        Inbound
      </Pill>
    );
  }
  if (direction === "out") {
    return (
      <Pill tone="brand" className={cn("px-2 py-0.5 text-[11px]", compact && "px-1.5")}>
        <ArrowUpRight aria-hidden className="size-3" />
        Outbound
      </Pill>
    );
  }
  return null;
}

function AddressList({ value }: { value: string | null | undefined }) {
  const parsed = parseAddresses(value);
  if (parsed.length === 0) return <>{DASH}</>;
  return (
    <span className="flex flex-wrap gap-x-2 gap-y-0.5">
      {parsed.map((addr, i) => (
        <span key={`${addr.raw}-${i}`} className="[overflow-wrap:anywhere]">
          {addr.name ? (
            <>
              <span className="font-semibold text-foreground">{addr.name}</span>
              {addr.email && <span className="text-muted-foreground"> &lt;{addr.email}&gt;</span>}
            </>
          ) : (
            <span className="font-medium text-foreground">{addr.email ?? addr.raw}</span>
          )}
          {i < parsed.length - 1 ? "," : ""}
        </span>
      ))}
    </span>
  );
}

function OriginLine({ item }: { item: TimelineItem }) {
  const dir = resolveDirection(item);
  const sender = summarizeSender(item.from);
  const recipients = summarizeRecipients(item.to, item.cc);

  if (!dir && !sender && !recipients) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
      <DirectionBadge direction={dir} compact />
      {sender && (
        <span className="min-w-0 font-semibold text-foreground [overflow-wrap:anywhere]" title={sender.full}>
          {sender.label}
        </span>
      )}
      {sender && recipients && (
        <ArrowRight aria-hidden className="size-3 shrink-0 text-muted-foreground" />
      )}
      {recipients && (
        <span className="min-w-0 text-muted-foreground [overflow-wrap:anywhere]" title={recipients.full}>
          {!sender ? `To ${recipients.label}` : recipients.label}
        </span>
      )}
    </div>
  );
}

function DateBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-md bg-(--fp-blue-50) px-2 py-0.5 text-xs font-semibold text-(--fp-blue-dark) tabular-nums", className)}>
      <Calendar aria-hidden className="size-3 opacity-75" />
      {children}
    </span>
  );
}

function DateSectionHeader({ label, countText }: { label: string; countText: string }) {
  return (
    <div className="mb-2.5 flex items-center gap-2.5 px-0.5">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[-0.01em] text-foreground">
        <Calendar aria-hidden className="size-3.5 text-primary" />
        {label}
      </span>
      <span aria-hidden className="h-px flex-1 bg-border" />
      <span className="text-[11px] font-medium text-muted-foreground tabular-nums">{countText}</span>
    </div>
  );
}

function MailboxFooter({ item }: { item: TimelineItem }) {
  const ev = EVENT[item.stage] ?? { label: item.stage, tone: "neutral" as PillTone };
  const boxes = mailboxesOf(item);
  const mailboxLabel = boxes.length > 1 ? `${boxes[0]} +${boxes.length - 1}` : boxes[0];
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
      <Pill tone={ev.tone}>{ev.label}</Pill>
      {item.amounts.map((m, j) => (
        <span key={j} className="font-semibold text-foreground tabular-nums">{money(m)}</span>
      ))}
      {item.department && <span className="font-medium text-foreground/80">{item.department}</span>}
      {mailboxLabel && (
        <span className="min-w-0 truncate" title={boxes.join(", ")}>
          {item.department ? "· " : ""}
          {mailboxLabel}
        </span>
      )}
    </div>
  );
}

function ThreadMessageRow({
  t,
  isExpanded,
  isFocused,
  canCollapse,
  onToggle,
}: {
  t: TimelineItem;
  isExpanded: boolean;
  isFocused: boolean;
  canCollapse: boolean;
  onToggle: () => void;
}) {
  const { body } = split(t);
  const ev = EVENT[t.stage] ?? { label: t.stage, tone: "neutral" as PillTone };
  const when = stamp(t.date);
  const boxes = mailboxesOf(t);
  const dir = resolveDirection(t);
  const sender = summarizeSender(t.from);
  const recipients = summarizeRecipients(t.to, t.cc);

  const full = useQuery({
    ...rawItemBodyQuery(t.raw_item_id),
    enabled: isExpanded && (t.snippet?.length ?? 0) >= SNIPPET_CAP,
  });
  const { reply, earlier } = splitQuoted(tidy(full.data?.trim() || body));
  const articleRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (isFocused && canCollapse) {
      articleRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [isFocused, canCollapse]);

  if (!isExpanded) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex w-full items-start gap-3 rounded-2xl px-4 py-3 text-left transition-colors outline-none hover:bg-lift focus-visible:ring-2 focus-visible:ring-ring",
          dir === "out"
            ? "bg-[color-mix(in_srgb,var(--primary)_7%,var(--card))]"
            : "bg-card",
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs">
              <DirectionBadge direction={dir} compact />
              <span className="font-semibold text-foreground [overflow-wrap:anywhere]">
                {sender?.label ?? (boxes.length ? boxes[0] : "Unknown sender")}
              </span>
              {recipients && (
                <span className="inline-flex items-center gap-1 text-muted-foreground [overflow-wrap:anywhere]">
                  <ArrowRight aria-hidden className="size-3 shrink-0" />
                  {recipients.label}
                </span>
              )}
              <Pill tone={ev.tone} className="px-2 py-0 text-[11px]">{ev.label}</Pill>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{shortDateTime(t.date)}</span>
          </div>
          {body && <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{body}</p>}
        </div>
        <ChevronRight aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      </button>
    );
  }

  return (
    <article
      ref={articleRef}
      className={cn(
        "rounded-2xl p-4 sm:p-5",
        dir === "out"
          ? "bg-[color-mix(in_srgb,var(--primary)_7%,var(--card))]"
          : "bg-card",
        isFocused && canCollapse && "ring-2 ring-primary/35",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <DirectionBadge direction={dir} />
            <span className="text-sm font-semibold text-foreground [overflow-wrap:anywhere]">
              {sender ? formatAddressOne(parseAddresses(t.from)[0]) : (boxes.length ? `Captured in ${boxes.join(", ")}` : "Message")}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground tabular-nums">
            <span>{when}</span>
            <Pill tone={ev.tone}>{ev.label}</Pill>
            {t.amounts.map((m, j) => (
              <span key={j} className="font-semibold text-foreground">{money(m)}</span>
            ))}
          </div>
        </div>
        {canCollapse && (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={onToggle}
            aria-label="Collapse message"
            className="shrink-0 text-muted-foreground"
          >
            Collapse
          </Button>
        )}
      </div>

      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl bg-sunk px-3 py-2.5 text-xs">
        <dt className="font-medium text-muted-foreground">From</dt>
        <dd className="min-w-0 [overflow-wrap:anywhere]">
          {t.from ? <AddressList value={t.from} /> : <span className="text-muted-foreground">{DASH}</span>}
        </dd>
        {t.to && (
          <>
            <dt className="font-medium text-muted-foreground">To</dt>
            <dd className="min-w-0 [overflow-wrap:anywhere]"><AddressList value={t.to} /></dd>
          </>
        )}
        {t.cc && (
          <>
            <dt className="font-medium text-muted-foreground">Cc</dt>
            <dd className="min-w-0 [overflow-wrap:anywhere]"><AddressList value={t.cc} /></dd>
          </>
        )}
        <dt className="font-medium text-muted-foreground">{boxes.length > 1 ? "Mailboxes" : "Mailbox"}</dt>
        <dd className="min-w-0 [overflow-wrap:anywhere] text-muted-foreground">
          {boxes.length ? boxes.join(", ") : DASH}
          {t.department && <> · <span className="text-foreground">{t.department}</span></>}
        </dd>
      </dl>

      {full.isPending && full.fetchStatus !== "idle" && (
        <p className="mt-2.5 text-xs text-muted-foreground">Loading the full message…</p>
      )}
      {full.isError && (
        <p className="mt-2.5 text-xs text-muted-foreground">
          Couldn’t load the full message. Showing the first {SNIPPET_CAP} characters.
        </p>
      )}

      <div className="mt-3.5">
        <Paragraphs text={reply || DASH} className="text-[13.5px]" />
        {earlier && (
          <details className="group mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-1 -mx-2 text-xs font-semibold text-muted-foreground outline-none hover:bg-lift hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              <ChevronRight aria-hidden className="size-3.5 transition-transform group-open:rotate-90 motion-reduce:transition-none" />
              <span className="group-open:hidden">Show quoted text</span>
              <span className="hidden group-open:inline">Hide quoted text</span>
            </summary>
            <Paragraphs text={earlier} className="mt-2 rounded-xl bg-sunk px-3 py-2.5 text-[13px] text-muted-foreground" />
          </details>
        )}
      </div>
    </article>
  );
}

function ThreadReaderDialog({
  thread,
  focusedId,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
}: {
  thread: ConversationThread;
  focusedId: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [expandedIds, setExpandedIds] = useState<Set<number>>(() => new Set([focusedId]));
  const [lastFocusKey, setLastFocusKey] = useState(`${thread.key}:${focusedId}`);
  const currentFocusKey = `${thread.key}:${focusedId}`;
  if (currentFocusKey !== lastFocusKey) {
    setLastFocusKey(currentFocusKey);
    setExpandedIds(new Set([focusedId]));
  }

  const multi = thread.items.length > 1;
  const allExpanded = thread.items.every((m) => expandedIds.has(m.raw_item_id));
  const firstDay = shortDay(thread.items[0]?.date ?? null);
  const lastDay = shortDay(thread.latest.date);
  const spanLabel = firstDay === lastDay ? firstDay : `${firstDay} – ${lastDay}`;

  const toggleId = (rawId: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(rawId)) {
        if (next.size > 1) next.delete(rawId);
      } else {
        next.add(rawId);
      }
      return next;
    });
  };

  return (
    <>
      <DialogHeader className="gap-1.5 px-5 pt-5 pb-3.5">
        <DialogTitle className="pr-8 text-[15px] leading-snug font-semibold break-words">
          {thread.subject || "No subject"}
        </DialogTitle>
        <DialogDescription className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
            <span>{thread.items.length} {thread.items.length === 1 ? "message" : "messages"}</span>
            {spanLabel !== DASH && <span>· {spanLabel}</span>}
            {thread.inboundCount > 0 && <span>· {thread.inboundCount} inbound</span>}
            {thread.outboundCount > 0 && <span>· {thread.outboundCount} outbound</span>}
          </span>
          <span className="flex items-center gap-1">
            {multi && (
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={() =>
                  setExpandedIds(
                    allExpanded ? new Set([focusedId]) : new Set(thread.items.map((m) => m.raw_item_id)),
                  )
                }
              >
                {allExpanded ? "Collapse others" : "Expand all"}
              </Button>
            )}
            {(hasPrev || hasNext) && (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  disabled={!hasPrev}
                  onClick={onPrev}
                  aria-label="Previous conversation"
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  disabled={!hasNext}
                  onClick={onNext}
                  aria-label="Next conversation"
                >
                  <ChevronRight className="size-4" />
                </Button>
              </>
            )}
          </span>
        </DialogDescription>
      </DialogHeader>
      <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain bg-sunk p-4 sm:p-5">
        {thread.items.map((msg) => (
          <ThreadMessageRow
            key={msg.raw_item_id}
            t={msg}
            isExpanded={expandedIds.has(msg.raw_item_id) || !multi}
            isFocused={msg.raw_item_id === focusedId}
            canCollapse={multi}
            onToggle={() => toggleId(msg.raw_item_id)}
          />
        ))}
      </div>
    </>
  );
}

function SingleMessageCard({
  t,
  cardClassName,
  onOpen,
}: {
  t: TimelineItem;
  cardClassName?: string;
  onOpen: () => void;
}) {
  const { subject, body } = split(t);
  const displaySubj = t.subject || subject;
  const preview = cleanPreview(body);
  const dir = resolveDirection(t);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(
        cardClassName && "border border-border shadow-(--fp-shadow-1)",
        "block w-full rounded-xl px-4 py-3 text-left outline-none transition-all hover:border-foreground/15 hover:bg-lift focus-visible:ring-2 focus-visible:ring-ring/30",
        dir === "out"
          ? "bg-[color-mix(in_srgb,var(--primary)_4%,var(--card))]"
          : (cardClassName ?? "bg-sunk hover:bg-lift dark:bg-accent/60 dark:hover:bg-accent"),
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <OriginLine item={t} />
        </div>
        <DateBadge>{shortDateTime(t.date)}</DateBadge>
      </div>
      {displaySubj && (
        <p className={cn("text-[13.5px] font-semibold break-words text-foreground", (dir || t.from || t.to) && "mt-2")}>
          {displaySubj}
        </p>
      )}
      {preview && (
        <p className={cn("line-clamp-1 text-xs break-words", displaySubj ? "mt-0.5 text-muted-foreground" : "mt-1.5 text-foreground")}>
          {preview}
        </p>
      )}
      <MailboxFooter item={t} />
    </button>
  );
}

function ThreadGroupCard({
  thread,
  cardClassName,
  onOpenMessage,
}: {
  thread: ConversationThread;
  cardClassName?: string;
  onOpenMessage: (t: TimelineItem) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [showAllTurns, setShowAllTurns] = useState(false);
  if (thread.items.length === 1) {
    return (
      <SingleMessageCard
        t={thread.items[0]}
        cardClassName={cardClassName}
        onOpen={() => onOpenMessage(thread.items[0])}
      />
    );
  }

  const firstDay = shortDay(thread.items[0]?.date ?? null);
  const lastDay = shortDay(thread.latest.date);
  const spanLabel = firstDay === lastDay ? firstDay : `${firstDay} – ${lastDay}`;
  const latestEv = EVENT[thread.latest.stage] ?? { label: thread.latest.stage, tone: "neutral" as PillTone };
  const latestPreview = cleanPreview(split(thread.latest).body);
  const latestSender = summarizeSender(thread.latest.from);
  const hiddenCount = thread.items.length > 4 && !showAllTurns ? thread.items.length - 4 : 0;
  const visibleTurns = hiddenCount > 0
    ? [thread.items[0], ...thread.items.slice(-3)]
    : thread.items;

  return (
    <div className={cn("overflow-hidden rounded-xl transition-colors", cardClassName ? "border border-border bg-card shadow-(--fp-shadow-1)" : "bg-sunk dark:bg-accent/40")}>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-start gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-lift focus-visible:ring-2 focus-visible:ring-ring/30"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DateBadge>{spanLabel}</DateBadge>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
              <Pill tone={latestEv.tone} className="px-2 py-0 text-[11px]">{latestEv.label}</Pill>
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {thread.items.length} msgs
              </span>
            </span>
          </div>
          <h4 className="mt-2 min-w-0 text-[13.5px] font-semibold leading-snug break-words text-foreground">
            {thread.subject}
          </h4>
          {!expanded && latestPreview && (
            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
              {latestSender ? <span className="font-medium text-foreground/80">{latestSender.label}: </span> : null}
              {latestPreview}
            </p>
          )}
        </div>
        <ChevronDown aria-hidden className={cn("mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200", expanded && "rotate-180")} />
      </button>

      {expanded && (
        <ol className="flex flex-col gap-1.5 border-t border-(--fp-line-soft) bg-sunk/60 p-2.5 sm:p-3">
          {visibleTurns.map((msg, idx) => {
            const preview = cleanPreview(split(msg).body);
            const dir = resolveDirection(msg);
            const showHiddenBannerAfterFirst = hiddenCount > 0 && idx === 0;
            return (
              <li key={`${msg.raw_item_id}-${idx}`} className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenMessage(msg)}
                  aria-haspopup="dialog"
                  className={cn(
                    "block w-full rounded-lg border border-border/70 px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/30",
                    dir === "out"
                      ? "bg-[color-mix(in_srgb,var(--primary)_6%,var(--card))] hover:bg-[color-mix(in_srgb,var(--primary)_11%,var(--card))]"
                      : "bg-card hover:bg-lift",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <OriginLine item={msg} />
                    </div>
                    <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-foreground tabular-nums">
                      {shortDateTime(msg.date)}
                    </span>
                  </div>
                  {preview && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground break-words">{preview}</p>}
                  <MailboxFooter item={msg} />
                </button>
                {showHiddenBannerAfterFirst && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => setShowAllTurns(true)}
                    className="self-start text-xs text-muted-foreground hover:text-foreground"
                  >
                    Show {hiddenCount} earlier {hiddenCount === 1 ? "message" : "messages"} in thread
                  </Button>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

type ViewMode = "threads" | "messages";
type DirectionFilter = "all" | "in" | "out";

/** Conversation timeline with thread flow, explicit sender/recipient origin, and chronological thread reader. */
export function Conversations({
  items,
  truncated,
  title = "Recent conversations",
  cardClassName,
}: {
  items: TimelineItem[];
  truncated: boolean;
  title?: string;
  cardClassName?: string;
}) {
  const [mode, setMode] = useState<ViewMode>("threads");
  const [dirFilter, setDirFilter] = useState<DirectionFilter>("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);

  const [openState, setOpenState] = useState<{ threadKey: string; focusedId: number } | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const counts = useMemo(() => {
    let inbound = 0;
    let outbound = 0;
    for (const item of items) {
      const dir = resolveDirection(item);
      if (dir === "in") inbound += 1;
      else if (dir === "out") outbound += 1;
    }
    return { inbound, outbound, hasDirections: inbound > 0 || outbound > 0 };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (dirFilter !== "all" && resolveDirection(item) !== dirFilter) return false;
      if (!q) return true;
      const { subject, body } = split(item);
      const haystack = [
        item.subject,
        subject,
        body,
        item.from,
        item.to,
        item.cc,
        item.department,
        ...mailboxesOf(item),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, dirFilter, query]);

  const allThreads = useMemo(() => groupThreads(items), [items]);
  const visibleThreads = useMemo(() => groupThreads(filteredItems), [filteredItems]);

  if (items.length === 0) {
    return <p className="rounded-2xl bg-card p-4 text-sm text-muted-foreground">No staged messages.</p>;
  }

  const orderedMessages = newestFirst ? [...filteredItems].reverse() : filteredItems;
  const pagedMessages = orderedMessages.slice(0, shown);
  const pagedThreads = visibleThreads.slice(0, shown);

  const monthGroups: { label: string; rows: TimelineItem[] }[] = [];
  for (const t of pagedMessages) {
    const label = month(t.date);
    const g = monthGroups[monthGroups.length - 1];
    if (g?.label === label) g.rows.push(t);
    else monthGroups.push({ label, rows: [t] });
  }

  const threadMonthGroups: { label: string; threads: ConversationThread[] }[] = [];
  for (const th of pagedThreads) {
    const label = month(th.latest.date);
    const g = threadMonthGroups[threadMonthGroups.length - 1];
    if (g?.label === label) g.threads.push(th);
    else threadMonthGroups.push({ label, threads: [th] });
  }

  const openMessage = (t: TimelineItem) => {
    const rawSubj = t.subject || split(t).subject;
    const norm = normalizeSubjectKey(rawSubj);
    const threadKey = norm ? `subj:${norm}` : `raw:${t.raw_item_id}`;
    setOpenState({ threadKey, focusedId: t.raw_item_id });
    setIsOpen(true);
  };

  const navThreads = visibleThreads.length > 0 ? visibleThreads : allThreads;
  const activeThreadIndex = openState
    ? navThreads.findIndex((th) => th.key === openState.threadKey)
    : -1;
  const fallbackThread = activeThreadIndex < 0 && openState
    ? allThreads.find((th) => th.key === openState.threadKey) ?? null
    : null;
  const activeThread = activeThreadIndex >= 0 ? navThreads[activeThreadIndex] : fallbackThread;

  const countText = mode === "threads"
    ? `${visibleThreads.length} ${visibleThreads.length === 1 ? "thread" : "threads"}`
    : `${Math.min(shown, orderedMessages.length)} of ${filteredItems.length}`;

  // In the client sheet (cardClassName set) white surfaces sit on white, so they get the thin edge outline.
  const surfaceTone = cardClassName ? "border border-edge bg-card" : "bg-sunk";

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex min-w-0 items-baseline gap-2">
          <h3 className="text-[13px] font-semibold text-foreground">{title}</h3>
          <span className="text-xs text-muted-foreground tabular-nums">{countText}</span>
        </div>
        <div role="tablist" aria-label="Conversation view" className={cn("inline-flex shrink-0 gap-1 rounded-full p-1", surfaceTone)}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "threads"}
            onClick={() => { setMode("threads"); setShown(PAGE); }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              mode === "threads" ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Layers aria-hidden className="size-3.5" />
            Threads
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "messages"}
            onClick={() => { setMode("messages"); setShown(PAGE); }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              mode === "messages" ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <List aria-hidden className="size-3.5" />
            Timeline
          </button>
        </div>
      </div>

      {(counts.hasDirections || items.length > 5 || mode === "messages") && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {items.length > 5 && (
            <div className="relative w-full sm:w-auto sm:min-w-[10rem] sm:flex-1">
              <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
                placeholder="Filter sender, subject…"
                aria-label="Filter conversations"
                className={cn(
                  "h-9 w-full rounded-full border-0 pr-8 pl-8.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 hover:bg-lift focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden",
                  surfaceTone,
                )}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          )}

          {counts.hasDirections && (
            <div className={cn("inline-flex shrink-0 items-center gap-0.5 rounded-full p-1", surfaceTone)} role="group" aria-label="Filter by direction">
              {(
                [
                  { id: "all", label: "All", count: items.length },
                  { id: "in", label: "Inbound", count: counts.inbound },
                  { id: "out", label: "Outbound", count: counts.outbound },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={dirFilter === f.id}
                  onClick={() => { setDirFilter(f.id); setShown(PAGE); }}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                    dirFilter === f.id
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span>{f.label}</span>
                  <span className="text-[11px] font-normal text-muted-foreground tabular-nums">{f.count}</span>
                </button>
              ))}
            </div>
          )}

          {mode === "messages" && (
            <button
              type="button"
              onClick={() => setNewestFirst((v) => !v)}
              aria-label={newestFirst ? "Sorted newest first, switch to oldest first" : "Sorted oldest first, switch to newest first"}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted-foreground outline-none transition-colors hover:bg-lift hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                surfaceTone,
              )}
            >
              <ArrowDownUp aria-hidden className="size-3.5" />
              {newestFirst ? "Newest" : "Oldest"}
            </button>
          )}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className={cn("rounded-2xl p-4 text-sm text-muted-foreground", surfaceTone)}>
          No messages match this filter.{" "}
          <button
            type="button"
            onClick={() => { setDirFilter("all"); setQuery(""); }}
            className="link-draw font-semibold text-primary-text"
          >
            Reset filters
          </button>
        </div>
      ) : mode === "threads" ? (
        <>
          <div className="flex flex-col gap-5">
            {threadMonthGroups.map((g) => (
              <section key={g.label}>
                <DateSectionHeader label={g.label} countText={`${g.threads.length} ${g.threads.length === 1 ? "thread" : "threads"}`} />
                <div className="flex flex-col gap-2">
                  {g.threads.map((th) => (
                    <ThreadGroupCard
                      key={th.key}
                      thread={th}
                      cardClassName={cardClassName}
                      onOpenMessage={openMessage}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
          {shown < visibleThreads.length && (
            <Button variant="secondary" size="sm" className="mt-3" onClick={() => setShown((n) => n + PAGE)}>
              Show older threads ({visibleThreads.length - shown})
            </Button>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-col gap-5">
            {monthGroups.map((g) => (
              <section key={g.label}>
                <DateSectionHeader label={g.label} countText={`${g.rows.length} ${g.rows.length === 1 ? "message" : "messages"}`} />
                <ol className="flex flex-col gap-2">
                  {g.rows.map((t, i) => (
                    <li key={`${t.raw_item_id}-${i}`}>
                      <SingleMessageCard
                        t={t}
                        cardClassName={cardClassName}
                        onOpen={() => openMessage(t)}
                      />
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          {shown < orderedMessages.length && (
            <Button variant="secondary" size="sm" className="mt-3" onClick={() => setShown((n) => n + PAGE)}>
              Show older ({orderedMessages.length - shown})
            </Button>
          )}
        </>
      )}

      {truncated && (
        <p className="mt-3 px-1 text-xs text-muted-foreground">
          Showing the {items.length} most recent loaded messages; older messages are not loaded.
        </p>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="flex max-h-[min(calc(100dvh-2rem),48rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl">
          {activeThread && openState && (
            <ThreadReaderDialog
              thread={activeThread}
              focusedId={openState.focusedId}
              hasPrev={activeThreadIndex > 0}
              hasNext={activeThreadIndex >= 0 && activeThreadIndex < navThreads.length - 1}
              onPrev={() => {
                const prev = navThreads[activeThreadIndex - 1];
                if (prev) setOpenState({ threadKey: prev.key, focusedId: prev.latest.raw_item_id });
              }}
              onNext={() => {
                const next = navThreads[activeThreadIndex + 1];
                if (next) setOpenState({ threadKey: next.key, focusedId: next.latest.raw_item_id });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
