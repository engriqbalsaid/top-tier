"use client";

import { useEffect, useState } from "react";
import { dubaiAreaShortNames } from "@/lib/dubai-areas";

export function HeroLocationBadge() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % dubaiAreaShortNames.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
      <span key={index} className="animate-fade-up">
        Now Serving {dubaiAreaShortNames[index]}
      </span>
    </span>
  );
}
