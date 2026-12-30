// Markdown tables (e.g. trade-off comparisons) scroll horizontally on narrow
// screens instead of overflowing the page.
export function Table(props: React.ComponentProps<"table">) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border">
      <table
        {...props}
        className="m-0! w-full text-base [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3 [&_thead]:bg-muted [&_tr]:border-border"
      />
    </div>
  );
}
