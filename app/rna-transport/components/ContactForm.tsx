"use client";

import { useState } from "react";

export default function ContactForm() {
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;

    const getVal = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement)?.value || "";

    const data = {
      name: getVal("name"),
      email: getVal("email"),
      phone: getVal("phone"),
      reason: getVal("reason"),
      stayDetails: getVal("destination"),
      message: getVal("message"),
      sourcePage: "transport",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setReason("");
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error", error);
      setStatus("error");
    }
  };

  const inputClass =
    "w-full p-3 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:outline-none focus:border-[var(--brand-orange)] transition-colors";
  const labelClass = "block text-sm font-medium mb-2 uppercase tracking-wider";

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6 text-neutral-white">
      {status === "success" && (
        <div className="p-4 bg-green-500/20 border border-green-500 rounded-md text-green-100">
          Thank you! Your message has been sent successfully.
        </div>
      )}
      {status === "error" && (
        <div className="p-4 bg-red-500/20 border border-red-500 rounded-md text-red-100">
          There was an error sending your message. Please try again later.
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name</label>
          <input type="text" id="name" className={inputClass} placeholder="John Doe" required />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email Address</label>
          <input type="email" id="email" className={inputClass} placeholder="john@example.com" required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className={labelClass}>Phone Number</label>
          <input type="tel" id="phone" className={inputClass} placeholder="+1 234 567 8900" />
        </div>
        <div>
          <label htmlFor="reason" className={labelClass}>Reason for Contact</label>
          <select
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full p-3 bg-white/10 border border-white/20 rounded-md text-white focus:outline-none focus:border-[var(--brand-orange)] transition-colors appearance-none"
            required
            style={{ backgroundColor: reason ? "rgba(255, 255, 255, 0.1)" : "" }}
          >
            <option value="" disabled className="bg-[var(--deep-teal)] text-white">Select a reason</option>
            <option value="information" className="bg-[var(--deep-teal)] text-white">Information Purpose</option>
            <option value="suggestion" className="bg-[var(--deep-teal)] text-white">Suggestion</option>
            <option value="complaint" className="bg-[var(--deep-teal)] text-white">Complaint</option>
            <option value="booking" className="bg-[var(--deep-teal)] text-white">Vehicle Booking Inquiry</option>
          </select>
        </div>
      </div>

      {reason === "booking" && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <label htmlFor="destination" className={labelClass}>
            Vehicle Type / Pickup Location / Dates (Specific Details)
          </label>
          <input
            type="text"
            id="destination"
            className={inputClass}
            placeholder="E.g., Bus for 20 people, Jeddah, Friday"
            required
          />
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClass}>Message / Details</label>
        <textarea
          id="message"
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="How can we help you?"
          required
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full md:w-auto px-8 py-4 bg-[var(--brand-orange)] hover:opacity-90 text-white font-bold rounded-md transition-all transform hover:-translate-y-1 shadow-lg uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}
