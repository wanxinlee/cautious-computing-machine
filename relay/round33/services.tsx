import { Link } from "@tanstack/react-router";

import { Reveal } from "./cta-buttons";

const SERVICES = [
  {
    name: "Facial Treatments",
    href: "/services/facial",
    copy: "Skin-first facials that read your complexion before choosing a method.",
    image: "/assets/services/premium-facial-hub.webp",
    span: "md:col-span-3 md:row-span-2",
    aspect: "aspect-[4/5] md:aspect-auto",
  },
  {
    name: "Lash",
    href: "/services/lash",
    copy: "Classic and volume lash sets, applied one by one.",
    image: "/assets/services/lash.webp",
    span: "md:col-span-3",
    aspect: "aspect-[16/10]",
  },
  {
    name: "Slimming",
    href: "/services/slimming",
    copy: "Six approaches to contouring, chosen around your goals.",
    image: "/assets/services/slimming-room.webp",
    span: "md:col-span-3",
    aspect: "aspect-[16/10]",
  },
  {
    name: "Head Spa",
    href: "/services/head-spa",
    copy: "A scalp and shoulder ritual with warm herbal steam.",
    image: "/assets/services/head-spa.webp",
    span: "md:col-span-3",
    aspect: "aspect-[16/10]",
  },
  {
    name: "Diode Hair Removal",
    href: "/services/diode-hair-removal",
    copy: "Laser hair removal calibrated to your skin tone.",
    image: "/assets/services/diode.webp",
    span: "md:col-span-3",
    aspect: "aspect-[16/10]",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Our Services
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-cocoa md:text-5xl">
            Discover Your Ritual
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/90">
            Personalised treatments for your skin, body and well-being.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
          {SERVICES.map((service, index) => (
            <Reveal key={service.name} delay={index * 0.05} className={service.span}>
              <Link
                to={service.href}
                className={
                  "group relative flex overflow-hidden rounded-2xl border border-blush transition-all duration-300 ease-out hover:-translate-y-1 hover:border-copper/50 hover:shadow-[0_20px_45px_-24px_rgba(91,57,43,0.4)] " +
                  service.aspect +
                  " " +
                  (service.span.includes("row-span-2") ? "h-full" : "")
                }
              >
                <img
                  src={service.image}
                  alt={service.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/15 to-transparent"
                />
                <div className="relative mt-auto flex w-full flex-col p-6">
                  <h3 className="font-display text-2xl text-ivory">{service.name}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/85">
                    {service.copy}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-champagne uppercase">
                    Discover the Ritual
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
