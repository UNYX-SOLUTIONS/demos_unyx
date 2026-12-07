import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em]",
          tone === "dark" ? "text-accent" : "text-primary"
        )}
      >
        <span
          className={cn(
            "h-px w-5",
            tone === "dark" ? "bg-accent/70" : "bg-primary/60"
          )}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-white" : "text-brand"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-[15px] leading-relaxed",
            tone === "dark" ? "text-slate-300" : "text-muted"
          )}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
