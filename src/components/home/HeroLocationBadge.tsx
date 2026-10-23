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
    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
      <span key={index} className="animate-fade-up">
        {prefix} {areas[index]}
      </span>
    </span>
  );
}
