import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export type BadgeTone =
  | "neutral"
  | "primary"
  | "positive"
  | "warning"
  | "danger"
  | "dark"
  | "accent";

const tones: Record<BadgeTone, string> = {
  neutral: "border-line bg-mist text-muted",
  primary: "border-blue-200 bg-primary-soft text-blue-800",
  positive: "border-emerald-200 bg-positive-soft text-emerald-800",
  warning: "border-amber-200 bg-warning-soft text-amber-800",
  danger: "border-red-200 bg-danger-soft text-red-800",
  dark: "border-white/20 bg-white/5 text-slate-200",
  accent: "border-accent/40 bg-sky-400/10 text-accent",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold leading-tight",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
