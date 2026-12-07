import { cn } from "@/utils/cn";

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  className,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}) {
  return (
    <label className={cn("block min-w-0", className)}>
      <span className="mb-1 block text-[9px] font-semibold leading-tight text-muted">{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => {
          const parsed = Number(event.target.value);
          const next = Number.isFinite(parsed) ? parsed : 0;
          onChange(Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(min, next)));
        }}
        className="w-full rounded-lg border border-line-strong bg-white px-2.5 py-2 font-mono text-xs text-brand focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}
