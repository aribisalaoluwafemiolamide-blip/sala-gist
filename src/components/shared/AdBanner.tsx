interface Props {
  label: string;
  className?: string;
}

export function AdBanner({ label, className = "" }: Props) {
  return (
    <div
      className={`rounded-2xl border border-dashed border-brand-green/40 bg-brand-soft p-4 text-center text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200 ${className}`}
    >
      <p className="font-semibold uppercase tracking-wide text-brand-green">Advertisement</p>
      <p className="mt-1">{label}</p>
    </div>
  );
}
