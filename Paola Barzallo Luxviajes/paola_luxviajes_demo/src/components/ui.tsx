import type { ReactNode } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  Globe2,
  LayoutDashboard,
  Mail,
  RefreshCw,
  Rocket,
  Store,
  Users,
} from "lucide-react";

import type { IconKey } from "@/data/proposal";

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

const icons = {
  globe: Globe2,
  store: Store,
  users: Users,
  calendar: CalendarDays,
  layout: LayoutDashboard,
  sync: RefreshCw,
  mail: Mail,
  card: CreditCard,
  rocket: Rocket,
} satisfies Record<IconKey, typeof Globe2>;

export function ProposalIcon({
  name,
  className,
}: {
  name: IconKey;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "text-[10px] font-bold uppercase tracking-[0.24em]",
        tone === "dark" ? "text-teal-300" : "text-blue-600"
      )}
    >
      {children}
    </span>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "teal" | "warm" | "outline" | "dark";
  className?: string;
}) {
  const tones = {
    neutral: "border-slate-200 bg-white text-slate-600",
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    teal: "border-teal-200 bg-teal-50 text-teal-700",
    warm: "border-sand-200 bg-sand-50 text-clay-600",
    outline: "border-white/20 bg-white/5 text-slate-200",
    dark: "border-slate-700 bg-slate-900 text-slate-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function LogoLockup({
  tone = "light",
  compact = false,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <img
        src={tone === "dark" ? "/logo.png" : "/unyx.png"}
        alt="UNYX Solutions"
        className="h-8 w-auto max-w-[132px] shrink-0 object-contain"
      />
      {!compact && (
        <div className="leading-tight">
          <p
            className={cn(
              "font-display text-sm font-bold",
              tone === "dark" ? "text-white" : "text-slate-900"
            )}
          >
            UNYX Solutions
          </p>
          <p
            className={cn(
              "text-[10px]",
              tone === "dark" ? "text-slate-400" : "text-slate-500"
            )}
          >
            Software · IA · Automatización
          </p>
        </div>
      )}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-white" : "text-slate-950"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-sm leading-relaxed sm:text-base",
            tone === "dark" ? "text-slate-300" : "text-slate-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function CheckItem({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <li className={cn("flex items-start gap-2.5 text-sm", className)}>
      <span
        className={cn(
          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
          tone === "dark"
            ? "bg-teal-400/15 text-teal-300"
            : "bg-emerald-50 text-emerald-600"
        )}
      >
        <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className={tone === "dark" ? "text-slate-300" : "text-slate-600"}>
        {children}
      </span>
    </li>
  );
}

export function Stat({
  label,
  value,
  hint,
  tone = "light",
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        tone === "dark"
          ? "border-white/10 bg-white/5"
          : "border-slate-200 bg-white shadow-sm"
      )}
    >
      <p
        className={cn(
          "text-[10px] font-bold uppercase tracking-[0.16em]",
          tone === "dark" ? "text-slate-400" : "text-slate-500"
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl",
          tone === "dark" ? "text-white" : "text-slate-950"
        )}
      >
        {value}
      </p>
      {hint && (
        <p
          className={cn(
            "mt-1 text-xs",
            tone === "dark" ? "text-slate-400" : "text-slate-500"
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

export function PrimaryLink({
  href,
  children,
  className,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "ghost" | "demo";
}) {
  const variants = {
    primary:
      "bg-blue-600 text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500",
    demo: "bg-teal-400 text-ink shadow-lg shadow-teal-400/25 hover:bg-teal-300",
    secondary:
      "border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-blue-200 hover:bg-blue-50",
    dark: "border border-white/15 bg-white/5 text-white hover:bg-white/10",
    ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
  };

  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </a>
  );
}

export function Accordion({
  title,
  summary,
  children,
  defaultOpen = false,
}: {
  title: string;
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-blue-200"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 marker:hidden">
        <span className="min-w-0">
          <span className="block font-display text-base font-bold text-slate-900">
            {title}
          </span>
          <span className="mt-1 block text-sm text-slate-500">{summary}</span>
        </span>
        <ChevronDown
          className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-slate-100 px-5 py-4">{children}</div>
    </details>
  );
}
