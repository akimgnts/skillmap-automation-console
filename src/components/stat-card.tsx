import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="panel rounded-3xl p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
          {hint ? <p className="mt-2 text-sm text-[var(--muted)]">{hint}</p> : null}
        </div>
        {icon ? (
          <div className="rounded-2xl border border-white/8 bg-white/4 p-3 text-cyan-300">
            {icon}
          </div>
        ) : null}
      </div>
    </div>
  );
}
