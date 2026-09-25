import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";
import type { LucideIcon } from "lucide-react";

type Variant = "primary" | "secondary" | "outline" | "outlineLight" | "light" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-red-700 focus-visible:outline-primary shadow-card",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-ink-800 focus-visible:outline-secondary",
  outline:
    "border-2 border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white focus-visible:outline-ink-900",
  outlineLight:
    "border-2 border-white text-white hover:bg-white hover:text-ink-900 focus-visible:outline-white",
  light: "bg-white text-ink-900 hover:bg-ink-100 focus-visible:outline-white shadow-card",
  ghost: "text-ink-900 hover:bg-ink-100 focus-visible:outline-ink-900",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1fbd5a] focus-visible:outline-[#25D366] shadow-card",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-sm px-3.5 h-9 gap-1.5",
  md: "text-sm px-4 h-10 gap-2",
  lg: "text-base px-5 h-11 gap-2",
};

const baseClasses =
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-semibold transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  className?: string;
}

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

type ButtonAsAnchor = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string; external: true };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    icon: Icon,
    iconPosition = "right",
    className = "",
    children,
    ...rest
  } = props;

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  const iconEl = Icon ? (
    <Icon className={size === "lg" ? "h-[18px] w-[18px]" : "h-4 w-4"} aria-hidden="true" />
  ) : null;

  const content = (
    <>
      {iconPosition === "left" && iconEl}
      {children}
      {iconPosition === "right" && iconEl}
    </>
  );

  if ("href" in props && props.href) {
    if ("external" in props && props.external) {
      const { href, external, ...anchorRest } = rest as ButtonAsAnchor;
      void external;
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...anchorRest}
        >
          {content}
        </a>
      );
    }
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {content}
    </button>
  );
}
