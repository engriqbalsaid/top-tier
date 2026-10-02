import { ReactNode } from "react";

const toneMap = {
  primary: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
  dark: "bg-ink-900 text-white",
  light: "bg-white/15 text-white ring-1 ring-inset ring-white/30 backdrop-blur-sm",
  outline: "bg-transparent text-ink-700 ring-1 ring-inset ring-ink-300",
};

interface BadgeProps {
  children: ReactNode;
  tone?: keyof typeof toneMap;
  className?: string;
}

export function Badge({ children, tone = "primary", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex w-fit self-start items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
