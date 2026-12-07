import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/utils/cn";

export function Accordion({
  title,
  description,
  children,
  defaultOpen = false,
  tone = "light",
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const contentId = `accordion-content-${id}`;
  const buttonId = `accordion-button-${id}`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border",
        tone === "dark" ? "border-white/10 bg-white/5" : "border-line bg-white",
        className
      )}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40",
          tone === "dark" ? "hover:bg-white/5" : "hover:bg-mist/70"
        )}
      >
        <span className="min-w-0">
          <span
            className={cn(
              "block text-sm font-semibold",
              tone === "dark" ? "text-white" : "text-brand"
            )}
          >
            {title}
          </span>
          {description ? (
            <span
              className={cn(
                "mt-1 block text-xs leading-relaxed",
                tone === "dark" ? "text-slate-400" : "text-muted"
              )}
            >
              {description}
            </span>
          ) : null}
        </span>
        <span
          className={cn(
            "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-transform",
            open ? "rotate-180" : "rotate-0",
            tone === "dark"
              ? "border-white/20 bg-white/5 text-slate-300"
              : "border-line bg-mist text-muted"
          )}
          aria-hidden="true"
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className={cn(
          "border-t px-5 py-5",
          tone === "dark" ? "border-white/10" : "border-line"
        )}
      >
        {children}
      </div>
    </div>
  );
}
