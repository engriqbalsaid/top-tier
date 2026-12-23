"use client";

import { useEffect, useState } from "react";
export function HeroLocationBadge({ prefix, areas }: { prefix: string; areas: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % areas.length);
    }, 2600);
    return () => clearInterval(id);
  }, [areas.length]);

  return (
    <span className="inline-flex w-fit max-w-full items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
      {/* The first area name is in the server HTML at full opacity; only later names fade in.
         truncate keeps the badge on one line, so a long area name never pushes the H1 down. */}
      <span key={index} className={index === 0 ? "min-w-0 truncate" : "min-w-0 truncate animate-fade-up"}>
        {prefix} {areas[index]}
      </span>
    </span>
  );
}
