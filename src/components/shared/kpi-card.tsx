import { cn } from "@/lib/utils";

const TONE = { good: "text-success", warn: "text-warning", bad: "text-destructive", info: "text-info", muted: "text-muted-foreground" } as const;
const DOT = { good: "bg-success", warn: "bg-warning", bad: "bg-destructive", info: "bg-info", muted: "bg-muted-foreground" } as const;
export type Tone = keyof typeof TONE;

/** KPI card: label with a status dot, large tabular figure, supporting line. Pressable when onClick is set. */
export function KpiCard({ label, value, sub, tone = "muted", dot = tone, pressed, onClick, loading }: {
  label: string; value: React.ReactNode; sub: string; tone?: Tone; dot?: Tone; pressed?: boolean; onClick?: () => void; loading?: boolean;
}) {
  const body = (
    <>
      <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <span aria-hidden className={cn("size-2 rounded-full", DOT[dot])} />{label}
      </span>
      <span className={cn("mt-2 block text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] tabular-nums text-foreground sm:text-[2rem]", loading && "animate-pulse text-muted-foreground")}>{value}</span>
      <span className={cn("mt-1.5 hidden text-xs sm:block", TONE[tone])}>{sub}</span>
    </>
  );
  const cls = cn(
    "relative block w-full overflow-hidden rounded-xl border border-border bg-card p-5 text-left shadow-(--fp-shadow-1) transition-all",
    onClick && "outline-none hover:border-foreground/15 hover:shadow-[0_4px_12px_rgba(31,30,30,0.06)] focus-visible:ring-2 focus-visible:ring-ring/30 active:translate-y-px",
    pressed && "border-primary/60 bg-(--fp-blue-50) ring-1 ring-primary/20 hover:border-primary hover:bg-(--fp-blue-50)",
  );
  return onClick
    ? <button type="button" aria-pressed={!!pressed} onClick={onClick} className={cls}>{body}</button>
    : <div className={cls}>{body}</div>;
}
