import Image from "next/image";
import Link from "next/link";
import SectionContainer from "../Shared/SectionContainer";

const services = [
  {
    title: "RNA Travels",
    logo: "/assets/images/svgs/RNA_TRAVELS.svg",
    url: "/rna-travels",
    text: "Welcome to RNA Travels, your trusted travel partner in Jeddah, dedicated to making every journey simple, affordable, and stress-free. With years of experience in the travel industry, we provide complete travel solutions including airline ticket bookings, hotel reservations, holiday packages, guided tours, and visa processing services for individuals, families, and corporate clients.",
  },
  {
    title: "RNA Condotels",
    logo: "/assets/images/svgs/RNA_CONDOTOLS.svg",
    url: "/rna-condotels",
    text: "Welcome to RNA Condotel, where comfort, convenience, and quality living come together to create a truly exceptional stay experience. Located on Old Makkah Road, Jeddah, Saudi Arabia, 22525, RNA Condotel offers modern and fully furnished service apartments designed for both short-term and long-term stays.",
  },
  {
    title: "RNA Services",
    logo: "/assets/images/svgs/RNA_SERVICES.svg",
    url: "/rna-services",
    text: "Welcome to RNA Services, your trusted partner for government processing, documentation, and consultancy services in Jeddah, Saudi Arabia. We are dedicated to simplifying complex administrative procedures by providing reliable, efficient, and professional support to individuals, families, and businesses.",
  },
  {
    title: "RNA Production",
    logo: "/assets/images/svgs/RNA_PRODUCTION.svg",
    url: "/rna-production",
    text: "Welcome to RNA Production, a creative photography and videography company based in Jeddah, Saudi Arabia, dedicated to capturing life's most memorable moments with creativity, passion, and professionalism. We specialize in producing high-quality visual content that tells compelling stories and preserves memories that last a lifetime.",
  },
  {
    title: "RNA Transport",
    logo: "/assets/images/svgs/RNA_TRANSPORT.svg",
    url: "/rna-transport",
    text: "Welcome to RNA Transport, your reliable transportation partner in Jeddah, Saudi Arabia. We provide comfortable, safe, and punctual transport solutions for individuals, families, groups, and corporate clients, ensuring every trip is smooth and stress-free.",
  },
];

const BusinessGrid = () => {
  return (
    <section id="services" className="bg-white py-12 md:py-20">
      <SectionContainer>
        <div className="flex w-full flex-col gap-16 md:gap-20">
        {services.map((s, i) => (
          <div
            key={s.title}
            className={`flex flex-col items-center gap-8 md:gap-16 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Logo */}
            <div className={`flex w-full justify-center md:w-1/2 ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}>
              <Link href={s.url} aria-label={s.title} className={`group relative block aspect-square h-72 md:h-[450px] ${
                  s.title === "RNA Travels"
                    ? i % 2 === 0 ? "md:-translate-x-[2%]" : "md:translate-x-[2%]"
                    : i % 2 === 0 ? "md:-translate-x-[17%]" : "md:translate-x-[17%]"
                }`}
              >
                <Image
                  src={s.logo}
                  alt={`${s.title} logo`}
                  fill
                  unoptimized
                  sizes="450px"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-105 group-hover:drop-shadow-xl"
                />
              </Link>
            </div>

            {/* Text */}
            <div className="w-full text-left md:w-1/2">
              <p className="text-justify font-mont text-base font-normal leading-8 text-(--deep-teal) lg:text-lg">
                {s.text}
              </p>
              <Link
                href={s.url}
                className="mt-4 inline-block rounded-full bg-(--brand-orange) px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-(--brand-yellow)"
              >
                Learn more....
              </Link>
            </div>
          </div>
        ))}
        </div>
      </SectionContainer>
    </section>
  );
};

export default BusinessGrid;
