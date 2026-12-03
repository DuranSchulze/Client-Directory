export function PageHeader({ title, description, note, actions }: { title: string; description?: React.ReactNode; note?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <div className="min-w-0">
        <h1 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">{title}</h1>
        {description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>}
        {note && <div className="mt-2 flex">{note}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
