"use client";

import { useState } from "react";
import BookingForm from "./BookingForm";
import InquiryForm from "./InquiryForm";

export default function ContactTabs() {
  const [tab, setTab] = useState<"booking" | "inquiry">("booking");

  const tabClass = (active: boolean) =>
    `px-5 py-2 uppercase tracking-wider text-sm font-semibold border-b-2 transition-colors ${
      active ? "border-[var(--brand-orange)] text-white" : "border-transparent text-white/60 hover:text-white"
    }`;

  return (
    <div>
      <div className="flex gap-2 mb-8 border-b border-white/20" role="tablist">
        <button role="tab" aria-selected={tab === "booking"} onClick={() => setTab("booking")} className={tabClass(tab === "booking")}>
          Book a Ride
        </button>
        <button role="tab" aria-selected={tab === "inquiry"} onClick={() => setTab("inquiry")} className={tabClass(tab === "inquiry")}>
          Inquiry
        </button>
      </div>
      {tab === "booking" ? <BookingForm /> : <InquiryForm />}
    </div>
  );
}
