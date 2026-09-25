import type { LucideIcon } from "lucide-react";

const sizeMap = {
  sm: { box: "h-10 w-10 rounded-lg", icon: "h-5 w-5" },
  md: { box: "h-12 w-12 rounded-xl", icon: "h-6 w-6" },
  lg: { box: "h-16 w-16 rounded-2xl", icon: "h-8 w-8" },
};

const toneMap = {
  primary: "bg-primary/10 text-primary",
  dark: "bg-ink-900 text-white",
  light: "bg-white text-primary shadow-card",
  outline: "border-2 border-ink-200 text-ink-900",
};

interface IconBoxProps {
  icon: LucideIcon;
  size?: keyof typeof sizeMap;
  tone?: keyof typeof toneMap;
  className?: string;
}

export function IconBox({ icon: Icon, size = "md", tone = "primary", className = "" }: IconBoxProps) {
  const { box, icon } = sizeMap[size];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${box} ${toneMap[tone]} ${className}`}
    >
      <Icon className={icon} strokeWidth={2} aria-hidden="true" />
    </span>
  );
}
