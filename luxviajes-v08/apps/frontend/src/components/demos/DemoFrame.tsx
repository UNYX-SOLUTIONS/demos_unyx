import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";

import { cn } from "@/utils/cn";

function Dots() {
  return (
    <span className="flex shrink-0 gap-1" aria-hidden="true">
      <span className="h-1.5 w-1.5 rounded-full bg-red-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
    </span>
  );
}

export function AppFrame({
  title,
  badge,
  children,
  className,
}: {
  title: string;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-white shadow-card", className)}>
      <div className="flex items-center gap-2.5 border-b border-line bg-mist px-3.5 py-2.5">
        <Dots />
        <p className="min-w-0 truncate text-[10px] font-semibold text-muted">{title}</p>
        {badge ? <span className="ml-auto shrink-0">{badge}</span> : null}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function BrowserFrame({
  url,
  badge,
  children,
  className,
}: {
  url: string;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-white shadow-card", className)}>
      <div className="flex items-center gap-2.5 border-b border-line bg-[#edf1f7] px-3.5 py-2">
        <Dots />
        <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md border border-line bg-white px-2.5 py-1 font-mono text-[9px] text-muted">
          <LockKeyhole className="h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
          {url}
        </span>
        {badge ? <span className="shrink-0">{badge}</span> : null}
      </div>
      {children}
    </div>
  );
}
