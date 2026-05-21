type ContextStripProps = {
  label: string;
  value: string;
};

export function ContextStrip({ label, value }: ContextStripProps) {
  return (
    <div className="border-t border-line-soft pt-4 font-mono text-12 tracking-mono">
      <dl className="grid gap-2 sm:grid-cols-[max-content_1fr] sm:gap-x-6">
        <dt className="text-ink-low">{label}</dt>
        <dd className="text-ink-soft">{value}</dd>
      </dl>
    </div>
  );
}
