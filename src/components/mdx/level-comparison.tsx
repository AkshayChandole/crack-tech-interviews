// <LevelComparison><Senior>…</Senior><Staff>…</Staff></LevelComparison>
// Side-by-side view of what a senior and a staff-level answer cover.
export function LevelComparison({ children }: { children: React.ReactNode }) {
  return <div className="my-8 grid gap-4 sm:grid-cols-2">{children}</div>;
}

function LevelColumn({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className={`rounded-lg border-t-4 bg-muted px-5 py-4 ${className}`}
    >
      <p className="not-prose mb-2 text-sm font-semibold">{label}</p>
      <div className="text-base text-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </section>
  );
}

export function Senior({ children }: { children: React.ReactNode }) {
  return (
    <LevelColumn
      label="Senior answer"
      className="border-callout-tip text-callout-tip"
    >
      {children}
    </LevelColumn>
  );
}

export function Staff({ children }: { children: React.ReactNode }) {
  return (
    <LevelColumn
      label="Staff answer adds"
      className="border-callout-staff text-callout-staff"
    >
      {children}
    </LevelColumn>
  );
}
