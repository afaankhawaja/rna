"use client";

import { useState } from "react";
import DatePicker from "./DatePicker";
import TimePicker from "./TimePicker";
import { BANK_DETAILS, CARS, PARKING_NOTE, ROUTES, type CarId } from "../data";

const MAX_FILE_MB = 4;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

const inputClass =
  "w-full p-3 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:outline-none focus:border-[var(--brand-orange)] transition-colors";
const labelClass = "block text-sm font-medium mb-2 uppercase tracking-wider";
const optClass = "bg-[var(--deep-teal)] text-white";

export default function BookingForm() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [routeId, setRouteId] = useState("");
  const [carId, setCarId] = useState<CarId | "">("");
  const [method, setMethod] = useState<"bank" | "cash">("bank");
  const [file, setFile] = useState<File | null>(null);
  const [copied, setCopied] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [bookingNo, setBookingNo] = useState("");
  const [justBooked, setJustBooked] = useState(false);
  const [formError, setFormError] = useState("");

  const route = ROUTES.find((r) => r.id === routeId);
  const fare = route && carId ? route.fares[carId] : null;

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      /* ignore */
    }
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFormError("");
    if (f) {
      if (!ALLOWED_TYPES.includes(f.type)) {
        setFormError("Payment proof must be a JPG, PNG, WEBP or PDF file.");
        e.target.value = "";
        setFile(null);
        return;
      }
      if (f.size > MAX_FILE_BYTES) {
        setFormError(`File is too large. Maximum size is ${MAX_FILE_MB}MB.`);
        e.target.value = "";
        setFile(null);
        return;
      }
    }
    setFile(f);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");
    setStatus("idle");
    if (!date) return setFormError("Please select a date.");
    if (!time) return setFormError("Please select a time.");
    if (!routeId) return setFormError("Please select a route.");
    if (!carId) return setFormError("Please select a car.");
    if (method === "bank" && !file) {
      return setFormError("Please upload your payment screenshot or PDF.");
    }

    setStatus("loading");
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("sourcePage", "transport");
    fd.set("date", date);
    fd.set("time", time);
    fd.set("routeId", routeId);
    fd.set("carId", carId);
    fd.set("paymentMethod", method);
    if (method === "bank" && file) fd.set("payment", file);

    try {
      const response = await fetch("/api/contact", { method: "POST", body: fd });
      if (response.ok) {
        const json = await response.json();
        setBookingNo(json.bookingNumber || "");
        setStatus("success");
        setJustBooked(true);
        setTimeout(() => setJustBooked(false), 4000);
        form.reset();
        setDate("");
        setTime("");
        setRouteId("");
        setCarId("");
        setFile(null);
        setMethod("bank");
      } else {
        const json = await response.json().catch(() => null);
        setFormError(json?.error && response.status === 400 ? json.error : "");
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl space-y-6 text-white">
      {status === "success" && (
        <div className="p-4 bg-green-500/20 border border-green-500 rounded-md text-green-100">
          Thank you! Your booking request has been sent
          {bookingNo ? ` (Booking No. ${bookingNo})` : ""}. We will contact you shortly.
        </div>
      )}
      {status === "error" && !formError && (
        <div className="p-4 bg-red-500/20 border border-red-500 rounded-md text-red-100">
          There was an error sending your request. Please try again later.
        </div>
      )}
      {formError && (
        <div className="p-4 bg-red-500/20 border border-red-500 rounded-md text-red-100">{formError}</div>
      )}

      {/* Trip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Date</label>
          <DatePicker value={date} onChange={setDate} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Time</label>
          <TimePicker value={time} onChange={setTime} className={inputClass} />
        </div>
      </div>

      <div className="">
        <label htmlFor="route" className={labelClass}>Route</label>
        <select
          id="route"
          value={routeId}
          onChange={(e) => setRouteId(e.target.value)}
          className={inputClass}
          required
        >
          <option value="" disabled className={optClass}>Select route</option>
          {ROUTES.map((r) => (
            <option key={r.id} value={r.id} className={optClass}>{r.label}</option>
          ))}
        </select>
      </div>

      {/* Cars */}
      <div>
        <span className={labelClass}>Car</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3" role="radiogroup" aria-label="Car type">
          {CARS.map((c) => {
            const selected = carId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setCarId(c.id)}
                className={`rounded-md border p-3 text-left transition-colors ${
                  selected
                    ? "border-[var(--brand-orange)] bg-white/10"
                    : "border-white/20 hover:bg-white/5"
                }`}
              >
                <span className="block font-semibold text-sm">{c.name}</span>
                <span className="block text-xs text-white/60">{c.model}</span>
                <span className="block text-xs text-white/80 mt-1">{c.seats} seats</span>
                <span className="block text-sm mt-1 text-[var(--brand-orange)] font-semibold">
                  {route ? `${route.fares[c.id]} SR` : "—"}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-white/60 mt-2">
          {fare !== null
            ? `Fixed fare: ${fare} SR. `
            : "Select a route to see fares. "}
          {PARKING_NOTE}.
        </p>
      </div>

      {/* Guest */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Guest Name</label>
          <input name="name" id="name" type="text" className={inputClass} placeholder="John Doe" required />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Guest Mobile</label>
          <input name="phone" id="phone" type="tel" className={inputClass} placeholder="+966 5X XXX XXXX" required />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email Address</label>
          <input name="email" id="email" type="email" className={inputClass} placeholder="john@example.com" required />
        </div>
        <div>
          <label htmlFor="flightNo" className={labelClass}>Flight No. (optional)</label>
          <input name="flightNo" id="flightNo" type="text" className={inputClass} placeholder="SV258" />
        </div>
      </div>

      {/* Payment */}
      <div>
        <span className={labelClass}>Payment</span>
        <div className="flex flex-wrap gap-6 text-sm" role="radiogroup" aria-label="Payment method">
          {([
            ["bank", "Online bank transfer"],
            ["cash", "Pay in cash"],
          ] as const).map(([val, text]) => (
            <label key={val} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="paymentChoice"
                checked={method === val}
                onChange={() => setMethod(val)}
                className="accent-[var(--brand-orange)]"
              />
              {text}
            </label>
          ))}
        </div>

        {method === "bank" ? (
          <div className="mt-4 border-t border-white/20 pt-4 space-y-4">
            <p className="text-sm text-white/80">
              Transfer the fare{fare !== null ? ` (${fare} SR)` : ""} to the account below, then upload your payment proof.
            </p>
            <dl className="space-y-2 text-sm">
              {BANK_DETAILS.map((b) => (
                <div key={b.label} className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
                  <div className="min-w-0">
                    <dt className="text-white/60 text-xs uppercase tracking-wider">{b.label}</dt>
                    <dd className="font-semibold break-all">{b.value}</dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(b.value)}
                    className="shrink-0 text-xs px-3 py-1 rounded-full border border-white/30 hover:bg-white/10"
                  >
                    {copied === b.value ? "Copied" : "Copy"}
                  </button>
                </div>
              ))}
            </dl>
            <div>
              <label htmlFor="payment" className={labelClass}>Payment Screenshot / PDF</label>
              <input
                id="payment"
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={onFile}
                className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[var(--brand-orange)] file:text-white file:font-semibold file:cursor-pointer"
              />
              <p className="text-xs text-white/60 mt-2">
                JPG, PNG, WEBP or PDF, up to {MAX_FILE_MB}MB.
                {file ? ` Selected: ${file.name}` : ""}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-white/80 border-t border-white/20 pt-4">
            Pay the fare{fare !== null ? ` (${fare} SR)` : ""} in cash to the driver on the day of travel.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Notes (optional)</label>
        <textarea name="message" id="message" rows={3} className={`${inputClass} resize-none`} placeholder="Luggage, passengers, pickup point, special requests..." />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className={`w-full md:w-auto px-8 py-4 ${justBooked ? "bg-green-600" : "bg-[var(--brand-orange)]"} hover:opacity-90 text-white font-bold rounded-md transition-all transform hover:-translate-y-1 shadow-lg uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {status === "loading" ? "Booking..." : justBooked ? "✓ Booked!" : "Book Now"}
      </button>
    </form>
  );
}
