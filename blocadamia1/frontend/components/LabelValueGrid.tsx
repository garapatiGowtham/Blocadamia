import { ReactNode } from "react";

export interface LabelValueGridProps {
  items: Array<{ label: string; subLabel?: string; value: ReactNode }>;
}

export function LabelValueGrid({ items }: LabelValueGridProps) {
  return (
    <div className="break-words rounded-xl">
      {items.map(({ label, subLabel, value }) => (
        <div
          key={label}
          className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-6 py-3 border-b border-slate-200 last:border-none"
        >
          <div className="flex flex-col">
            <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
            {subLabel && <div className="text-xs text-slate-400">{subLabel}</div>}
          </div>
          <div className="min-w-0">{value}</div>
        </div>
      ))}
    </div>
  );
}

export interface DisplayValueProps {
  value: string;
  isCorrect: boolean;
  expected?: string;
}

export function DisplayValue({ value, isCorrect, expected }: DisplayValueProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className={isCorrect ? "text-green-700" : "text-red-600"}>{value}</p>
      {!isCorrect && expected ? <p className="text-xs text-slate-500">Expected: {expected}</p> : null}
    </div>
  );
}
