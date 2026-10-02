"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Caret } from "@/components/ui/Caret";

interface SelectProps {
  id?: string;
  name: string;
  options: string[];
  placeholder: string;
  className?: string;
}

export function Select({ id, name, options, placeholder, className = "" }: SelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className={`flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span className={value ? "text-ink-900" : "text-ink-400"}>{value || placeholder}</span>
        <Caret className={`h-2.5 w-2.5 shrink-0 text-ink-900 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 overflow-auto rounded-xl border border-ink-100 bg-white py-2 shadow-card-hover"
        >
          {options.map((option) => (
            <li key={option} role="option" aria-selected={option === value}>
              <button
                type="button"
                onClick={() => {
                  setValue(option);
                  setOpen(false);
                }}
                className={`block w-full px-4 py-3 text-center text-base transition-colors hover:bg-red-50 hover:text-primary ${
                  option === value ? "font-semibold text-primary" : "text-ink-500"
                }`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
