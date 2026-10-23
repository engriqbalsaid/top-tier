interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  // Use for longer, generated titles (e.g. service + area combinations) so
  // they wrap onto two balanced lines instead of a cramped three.
  compact?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
  compact = false,
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center mx-auto" : "text-start items-start";
  const titleSize = compact ? "text-2xl sm:text-3xl leading-snug" : "text-2xl sm:text-3xl leading-tight";

  return (
    <div className={`flex flex-col gap-4 ${compact ? "max-w-3xl" : "max-w-2xl"} ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {eyebrow}
        </span>
      )}
      <h2 className={`${titleSize} font-extrabold tracking-tight text-ink-900 text-balance`}>{title}</h2>
      {description && (
        <p className="text-base sm:text-lg text-ink-600 text-pretty leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
