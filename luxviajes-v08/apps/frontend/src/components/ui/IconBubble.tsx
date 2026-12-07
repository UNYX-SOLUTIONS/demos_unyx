import type { LucideIcon } from "lucide-react";

import { cn } from "@/utils/cn";

const tones = {
  blue: "bg-primary-soft text-primary ring-blue-100",
  sky: "bg-sky-50 text-accent ring-sky-100",
  green: "bg-positive-soft text-emerald-700 ring-emerald-100",
  amber: "bg-warning-soft text-amber-700 ring-amber-100",
  red: "bg-danger-soft text-red-700 ring-red-100",
  slate: "bg-mist text-muted ring-line",
  dark: "bg-white/10 text-accent ring-white/10",
} as const;

export function IconBubble({
  icon: Icon,
  tone = "blue",
  size = "md",
  className,
}: {
  icon: LucideIcon;
  tone?: keyof typeof tones;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dimensions =
    size === "sm" ? "h-8 w-8 rounded-lg" : size === "lg" ? "h-12 w-12 rounded-2xl" : "h-10 w-10 rounded-xl";
  const iconSize = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";

  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center ring-1", dimensions, tones[tone], className)}
    >
      <Icon className={iconSize} aria-hidden="true" />
    </span>
  );
}
