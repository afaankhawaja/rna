"use client";

import { useState } from "react";

const inputClass =
  "w-full p-3 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:outline-none focus:border-[var(--brand-orange)] transition-colors";
const labelClass = "block text-sm font-medium mb-2 uppercase tracking-wider";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      reason: "Transport Inquiry",
      message: fd.get("message"),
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
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6 text-white">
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
          <label htmlFor="inq-name" className={labelClass}>Full Name</label>
          <input id="inq-name" name="name" type="text" className={inputClass} placeholder="John Doe" required />
        </div>
        <div>
          <label htmlFor="inq-email" className={labelClass}>Email Address</label>
          <input id="inq-email" name="email" type="email" className={inputClass} placeholder="john@example.com" required />
        </div>
      </div>

      <div>
        <label htmlFor="inq-phone" className={labelClass}>Phone Number</label>
        <input id="inq-phone" name="phone" type="tel" className={inputClass} placeholder="+966 5X XXX XXXX" />
      </div>

      <div>
        <label htmlFor="inq-message" className={labelClass}>Message / Details</label>
        <textarea id="inq-message" name="message" rows={5} className={`${inputClass} resize-none`} placeholder="How can we help you?" required />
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
