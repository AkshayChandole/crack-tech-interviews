// Highlighted box for a lesson's key takeaways. Wrap the list that follows the
// "## Key takeaways" heading, so the heading still appears in the TOC.
export function Takeaways({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg border border-primary/30 bg-brand-subtle px-6 py-2 text-foreground [&_li::marker]:text-primary">
      {children}
    </div>
  );
}
