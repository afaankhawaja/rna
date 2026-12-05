import Image from "next/image";
import dynamic from "next/dynamic";
const ContactForm = dynamic(() => import("./components/ContactForm"));

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RNA Transport",
  description: "RNA Transport, part of RNA Traders in Jeddah, KSA, connects customers with cars, trucks, buses and other vehicles for personal, business and commercial transportation needs.",
  alternates: {
    canonical: "/rna-transport",
  },
};

export default function RnaTransportPage() {
  return (
    <main className="flex flex-col min-h-screen bg-white font-mont overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] md:min-h-[75vh] flex flex-col items-center justify-end bg-black pb-20 md:pb-28">
        <Image
          src="/assets/images/transport-1.webp"
          alt="Transport Background"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="z-10 flex flex-col items-center mt-32 md:mt-48">
          <div className="relative w-56 h-56 md:w-80 md:h-80 mb-2 md:mb-4 drop-shadow-2xl">
            <Image
              src="/assets/images/RNA-Transport-02.png"
              alt="RNA Transport Logo"
              fill
              className="object-cover scale-130"
              priority
            />
          </div>
          <h1 className="text-white text-2xl md:text-4xl lg:text-4xl tracking-[0.1em] font-normal uppercase text-center px-4 drop-shadow-lg">
            RNA Transport (Transportation Services)
          </h1>
        </div>
      </section>

      {/* Slanted Divider / About Us Section */}
      <section id="about" className="relative bg-white pt-10 md:pt-2 pb-24 md:pb-32 px-6 md:px-12 lg:px-10">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-[99%]">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[90px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M1200 120L0 120 0 0 1200 120z" className="fill-white"></path>
          </svg>
        </div>

        <div className="absolute inset-0 z-0 opacity-5 translate-y-26">
          <Image
            src="/assets/icons/rna-backgroun-text.svg"
            alt="background logo"
            fill
            className="object-contain scale-[225%] rotate-12"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-mont uppercase text-(--deep-teal) mb-10">
            About Us
          </h2>
          <div className="space-y-4 text-(--deep-teal) leading-8 text-base font-mont font-normal lg:text-lg">
            <p>
              Welcome to RNA Transport, a reliable transportation solutions provider operating under the RNA Traders business group in Jeddah, Saudi Arabia. We are committed to making transportation convenient, accessible, and hassle-free by connecting customers with suitable transportation options for their personal, business, and commercial needs.
            </p>
            <p>
              Through RNA Transport, customers can arrange bookings for a wide range of vehicles, including cars, trucks, buses, and other transportation options. Whether you need a car for personal travel, a bus for group transportation, or a truck for cargo and goods transportation, we aim to provide flexible solutions to meet your requirements.
            </p>
            <p>
              Our goal is to simplify the vehicle booking process by offering convenient options, dependable support, and customer-focused services. We cater to individuals, families, businesses, and organizations looking for practical transportation solutions.
            </p>
            <p>
              As part of RNA Traders, RNA Transport shares the group&apos;s commitment to professionalism, reliability, and customer satisfaction. We continuously strive to make transportation arrangements easier while providing solutions suited to different needs and budgets.
            </p>
            <p className="font-bold text-[var(--dark-slate)]">
              RNA Transport – Moving You Forward, Every Journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative bg-[var(--deep-teal)] pt-16 md:pt-20 pb-24 md:pb-32 px-6 md:px-12 lg:px-24">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-[99%]">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[90px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0 0l1200 120H0V0z" className="fill-[var(--deep-teal)]"></path>
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl text-white font-medium mb-12 uppercase tracking-wide">
            Contact For More Information
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <ContactForm />
            <div className="w-full min-h-[400px] lg:min-h-full rounded-lg overflow-hidden shadow-2xl relative">
              <iframe
                src="https://maps.google.com/maps?q=21.5076533,39.1768468&hl=en&z=14&output=embed"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
