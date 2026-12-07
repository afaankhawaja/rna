"use client";

import { useEffect, useRef, useState } from "react";

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES = Array.from({ length: 60 }, (_, i) => i);
const PERIODS = ["AM", "PM"] as const;

type Period = (typeof PERIODS)[number];

const pad = (n: number) => String(n).padStart(2, "0");

function parse24h(value: string): { hour: number; minute: number; period: Period } | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const h24 = Number(match[1]);
  const minute = Number(match[2]);
  if (h24 > 23 || minute > 59) return null;
  const period: Period = h24 >= 12 ? "PM" : "AM";
  const hour = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hour, minute, period };
}

function to24h(hour: number, minute: number, period: Period): string {
  const h24 =
    period === "AM"
      ? hour === 12
        ? 0
        : hour
      : hour === 12
      ? 12
      : hour + 12;
  return `${pad(h24)}:${pad(minute)}`;
}

type Props = {
  value: string; // HH:mm (24h)
  onChange: (v: string) => void;
  className?: string;
};

export default function TimePicker({ value, onChange, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const parsed = parse24h(value);
  const display = parsed ? `${pad(parsed.hour)}:${pad(parsed.minute)} ${parsed.period}` : "Select time";

  const selectPart = (next: Partial<{ hour: number; minute: number; period: Period }>) => {
    const hour = next.hour ?? parsed?.hour ?? 12;
    const minute = next.minute ?? parsed?.minute ?? 0;
    const period = next.period ?? parsed?.period ?? "AM";
    onChange(to24h(hour, minute, period));
  };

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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      </button>
      {/* hidden input enables native required validation */}
      <input tabIndex={-1} aria-hidden="true" required value={value} onChange={() => {}} className="absolute inset-0 opacity-0 pointer-events-none" />

      {open && (
        <div role="dialog" aria-label="Choose time" className="absolute z-30 mt-2 w-72 rounded-lg border border-white/20 bg-[var(--deep-teal)] p-3 shadow-2xl">
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-white/60 uppercase tracking-wider mb-2">
            <span>Hr</span>
            <span>Min</span>
            <span>AM/PM</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="max-h-48 overflow-y-auto space-y-1 pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent]">
              {HOURS.map((h) => {
                const selected = parsed?.hour === h;
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() => selectPart({ hour: h })}
                    className={`w-full h-8 rounded transition-colors ${
                      selected
                        ? "bg-[var(--brand-orange)] text-white font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {pad(h)}
                  </button>
                );
              })}
            </div>
            <div className="max-h-48 overflow-y-auto space-y-1 pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent]">
              {MINUTES.map((m) => {
                const selected = parsed?.minute === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => selectPart({ minute: m })}
                    className={`w-full h-8 rounded transition-colors ${
                      selected
                        ? "bg-[var(--brand-orange)] text-white font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {pad(m)}
                  </button>
                );
              })}
            </div>
            <div className="space-y-1">
              {PERIODS.map((p) => {
                const selected = parsed?.period === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => selectPart({ period: p })}
                    className={`w-full h-8 rounded transition-colors ${
                      selected
                        ? "bg-[var(--brand-orange)] text-white font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-white/10 flex justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider bg-[var(--brand-orange)] text-white hover:opacity-90 transition-opacity"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
