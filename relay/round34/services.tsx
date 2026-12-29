import { Link } from "@tanstack/react-router";

import { Reveal } from "./cta-buttons";

const FEATURED_SERVICE = {
  name: "Facial Treatments",
  href: "/services/facial",
  copy: "Skin-first facials that read your complexion before choosing a method.",
  image: "/assets/services/premium-facial-hub.webp",
};

const OTHER_SERVICES = [
  {
    name: "Lash",
    href: "/services/lash",
    copy: "Classic and volume lash sets, applied one by one.",
    image: "/assets/services/lash.webp",
  },
  {
    name: "Slimming",
    href: "/services/slimming",
    copy: "Six approaches to contouring, chosen around your goals.",
    image: "/assets/services/slimming-room.webp",
  },
  {
    name: "Head Spa",
    href: "/services/head-spa",
    copy: "A scalp and shoulder ritual with warm herbal steam.",
    image: "/assets/services/head-spa.webp",
  },
  {
    name: "Diode Hair Removal",
    href: "/services/diode-hair-removal",
    copy: "Laser hair removal calibrated to your skin tone.",
    image: "/assets/services/diode.webp",
  },
];

const CARD_CLASS =
  "group relative flex w-full overflow-hidden rounded-2xl border border-blush transition-all duration-300 ease-out hover:-translate-y-1 hover:border-copper/50 hover:shadow-[0_20px_45px_-24px_rgba(91,57,43,0.4)]";

const IMAGE_CLASS =
  "absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105";

const OVERLAY_CLASS = "absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/20 to-transparent";

export function Services() {
  return (
    <section id="services" className="bg-cream py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Our Services
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.05] text-cocoa md:text-4xl">
            Discover Your Ritual
          </h2>
          <p className="mt-3 text-base leading-relaxed text-espresso/90">
            Personalised treatments for your skin, body and well-being.
          </p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          <Reveal>
            <Link
              to={FEATURED_SERVICE.href}
              className={CARD_CLASS + " aspect-[16/10] md:aspect-auto md:h-[340px]"}
            >
              <img
                src={FEATURED_SERVICE.image}
                alt={FEATURED_SERVICE.name}
                className={IMAGE_CLASS}
                loading="lazy"
              />
              <div aria-hidden className={OVERLAY_CLASS} />
              <div className="relative mt-auto flex w-full flex-col p-5 md:p-6">
                <h3 className="font-display text-xl text-ivory md:text-2xl">
                  {FEATURED_SERVICE.name}
                </h3>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ivory/85">
                  {FEATURED_SERVICE.copy}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-champagne uppercase">
                  Discover the Ritual
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {OTHER_SERVICES.map((service, index) => (
              <Reveal key={service.name} delay={(index + 1) * 0.05}>
                <Link
                  to={service.href}
                  className={CARD_CLASS + " aspect-[4/3] md:aspect-auto md:h-[160px]"}
                >
                  <img src={service.image} alt={service.name} className={IMAGE_CLASS} loading="lazy" />
                  <div aria-hidden className={OVERLAY_CLASS} />
                  <div className="relative mt-auto flex w-full flex-col p-3 md:p-4">
                    <h3 className="font-display text-sm text-ivory md:text-base">{service.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-ivory/85">
                      {service.copy}
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-champagne uppercase">
                      Discover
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
      </div>
    </section>
  );
}
