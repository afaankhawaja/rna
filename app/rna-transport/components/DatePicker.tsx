"use client";

import { useEffect, useRef, useState } from "react";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

type Props = {
  value: string; // YYYY-MM-DD
  onChange: (v: string) => void;
  className?: string;
};

export default function DatePicker({ value, onChange, className = "" }: Props) {
  const today = new Date();
  const todayIso = toIso(today.getFullYear(), today.getMonth(), today.getDate());
  const initial = value ? new Date(value + "T00:00:00") : today;

  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(initial.getFullYear());
  const [month, setMonth] = useState(initial.getMonth());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const shift = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const display = value
    ? new Date(value + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "Select date";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`${className} text-left flex items-center justify-between ${value ? "" : "text-white/50"}`}
      >
        <span>{display}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>
      {/* hidden input enables native required validation */}
      <input tabIndex={-1} aria-hidden="true" required value={value} onChange={() => {}} className="absolute inset-0 opacity-0 pointer-events-none" />

      {open && (
        <div role="dialog" aria-label="Choose date" className="absolute z-30 mt-2 w-72 rounded-lg border border-white/20 bg-[var(--deep-teal)] p-3 shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <button type="button" onClick={() => shift(-1)} aria-label="Previous month" className="px-2 py-1 rounded hover:bg-white/10">‹</button>
            <span className="text-sm font-semibold uppercase tracking-wider">{MONTHS[month]} {year}</span>
            <button type="button" onClick={() => shift(1)} aria-label="Next month" className="px-2 py-1 rounded hover:bg-white/10">›</button>
          </div>
          <div className="grid grid-cols-7 text-center text-xs text-white/60 mb-1">
            {DAYS.map((d) => <span key={d} className="py-1">{d}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-1 text-sm">
            {cells.map((d, i) => {
              if (d === null) return <span key={`e${i}`} />;
              const iso = toIso(year, month, d);
              const past = iso < todayIso;
              const selected = iso === value;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={past}
                  onClick={() => { onChange(iso); setOpen(false); }}
                  className={`h-8 rounded transition-colors ${
                    selected
                      ? "bg-[var(--brand-orange)] text-white font-semibold"
                      : iso === todayIso
                      ? "border border-white/40 hover:bg-white/10"
                      : "hover:bg-white/10"
                  } disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
