import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  changeLabel?: string;
  changeValue?: string;
  icon?: ReactNode;
  accent?: "primary" | "success" | "warning" | "neutral";
}

const accentPalette: Record<
  NonNullable<StatCardProps["accent"]>,
  string
> = {
  primary: "from-sky-500/15 to-sky-500/5 border-sky-500/30",
  success: "from-emerald-500/15 to-emerald-500/5 border-emerald-500/30",
  warning: "from-amber-500/15 to-amber-500/5 border-amber-500/30",
  neutral: "from-zinc-500/10 to-zinc-500/5 border-zinc-500/20",
};

export function StatCard({
  title,
  value,
  changeLabel,
  changeValue,
  icon,
  accent = "neutral",
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-white/90 p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/80 ${accentPalette[accent]}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-500">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
            {value}
          </p>
        </div>
        {icon && (
          <div className="flex size-12 items-center justify-center rounded-xl bg-white/70 text-zinc-700 shadow-inner dark:bg-zinc-800/70 dark:text-white">
            {icon}
          </div>
        )}
      </div>
      {(changeLabel || changeValue) && (
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-zinc-500">
          <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs uppercase tracking-wide text-zinc-600 dark:bg-zinc-800/70 dark:text-zinc-300">
            {changeLabel}
          </span>
          <span className="text-zinc-700 dark:text-zinc-200">
            {changeValue}
          </span>
        </div>
      )}
    </div>
  );
}
