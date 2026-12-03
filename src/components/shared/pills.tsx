import { cn } from "@/lib/utils";
import { STAGES, type Engagement, type Stage } from "@/lib/enums";

// Status chips: tint background + dark text in the semantic color (filepino.md §9.4).
const TONE = {
  neutral: "bg-(--fp-surface-alt) text-(--fp-ink-muted)",
  brand: "bg-(--fp-blue-50) text-(--fp-blue-dark)",
  info: "bg-(--fp-blue-50) text-(--fp-blue-dark)",
  success: "bg-(--fp-green-50) text-(--fp-success)",
  warning: "bg-(--fp-yellow-50) text-(--fp-warning)",
  danger: "bg-(--fp-red-50) text-(--fp-danger)",
  muted: "bg-(--fp-surface-alt) text-(--fp-ink-muted)",
} as const;
export type PillTone = keyof typeof TONE;

export function Pill({ tone = "neutral", className, children }: { tone?: PillTone; className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", TONE[tone], className)}>{children}</span>;
}

/** Neutral non-status tag for categories like source or intercompany entity: soft tonal fill without heavy borders. */
export function Tag({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-md bg-black/[0.045] px-2 py-0.5 text-xs font-medium whitespace-nowrap text-foreground/75 dark:bg-white/[0.08] dark:text-foreground/80", className)}>{children}</span>;
}

export function EngagementPill({ engagement, isNew }: { engagement: Engagement | null; isNew?: boolean }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {engagement === "active" && <Pill tone="success">Active</Pill>}
      {engagement === "inactive" && <Pill tone="muted">Inactive</Pill>}
      {engagement === null && <Pill tone="warning">Not set</Pill>}
      {isNew && <Pill tone="info" className="text-[11px]">New</Pill>}
    </span>
  );
}

export const STAGE_LABEL: Record<Stage, string> = { inquiry: "Inquiry", quoted: "Quoted", invoiced: "Invoiced", paid: "Paid" };

/** Four-step bar for the Gmail stage: 4px tall, 2px gaps, Dome Blue completed, --fp-line remaining (§10.5). */
export function StageSteps({ stage }: { stage: Stage | null }) {
  const reached = stage ? STAGES.indexOf(stage) : -1;
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={stage ? `Gmail stage: ${STAGE_LABEL[stage]}` : "No Gmail activity"}>
      {STAGES.map((s, i) => <i key={s} aria-hidden className={cn("h-1 w-[18px] rounded-[2px]", i <= reached ? "bg-(--fp-sky)" : "bg-border")} />)}
      <span className="ml-2 text-xs text-muted-foreground">{stage ? STAGE_LABEL[stage] : "No Gmail"}</span>
    </span>
  );
}

export function EntityTag({ className, children }: { className?: string; children: React.ReactNode }) {
  return <Tag className={cn("mr-1 mb-1", className)}>{children}</Tag>;
}
