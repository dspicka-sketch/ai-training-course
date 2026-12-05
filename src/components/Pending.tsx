// Visible marker for content not confirmed yet.
// `npm run launch-check` blocks a production launch while any remain.
export function Pending({ label, onDark = false }: { label: string; onDark?: boolean }) {
  const tone = onDark
    ? "border-on-brand/60 bg-on-brand/10 text-on-brand"
    : "border-accent/70 bg-accent/10 text-accent";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border border-dashed px-2.5 py-1 text-xs font-medium ${tone}`}>
      <span aria-hidden>●</span>
      To confirm: {label}
    </span>
  );
}
