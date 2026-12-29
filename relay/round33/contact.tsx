import { Reveal, BookRitualButton, BOOKING_URL } from "./cta-buttons";
import { LOCATIONS } from "@/lib/locations-data";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.12-2.9-6.99A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.11 0 4.09.82 5.58 2.31a7.9 7.9 0 0 1 2.32 5.92c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.15.82.84-3.07-.2-.32a8.17 8.17 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.24-8.24zm-4.42 4.7c-.17 0-.44.06-.67.32-.23.26-.88.86-.88 2.1 0 1.23.9 2.42 1.03 2.59.13.17 1.77 2.81 4.4 3.83 2.18.85 2.62.68 3.1.64.47-.04 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.06-.11-.23-.17-.48-.3-.26-.13-1.52-.75-1.76-.84-.23-.08-.4-.13-.57.13-.17.26-.65.84-.8 1.01-.15.17-.3.19-.55.06-.26-.13-1.08-.4-2.06-1.27-.76-.68-1.27-1.51-1.42-1.77-.15-.26-.02-.4.11-.53.11-.11.26-.3.38-.45.13-.15.17-.26.26-.43.08-.17.04-.32-.02-.45-.06-.13-.57-1.4-.79-1.92-.21-.5-.42-.44-.57-.44z" />
    </svg>
  );
}

function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M12 21s7-6.5 7-11.5A7 7 0 1 0 5 9.5C5 14.5 12 21 12 21z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.4" />
    </svg>
  );
}

function whatsAppLink(phoneHref: string) {
  return `https://wa.me/${phoneHref.replace("+", "")}`;
}

function directionsLink(mapQuery: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
}

export function Contact() {
  return (
    <section id="contact" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl leading-[1.05] text-cocoa md:text-5xl">
            Visit Our Studios
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/90">
            Every booking runs through our Fresha page, where you can see live
            availability and confirm your own time at either studio.
          </p>
          <div className="mt-6 flex justify-center">
            <BookRitualButton label="Book on Fresha" />
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {LOCATIONS.map((location, index) => (
            <Reveal
              key={location.name}
              delay={index * 0.05}
              className="rounded-2xl border border-blush bg-ivory p-7"
            >
              <h3 className="font-display text-2xl text-cocoa">{location.name}</h3>

              <div className="mt-5 overflow-hidden rounded-xl">
                <img
                  src={location.photo}
                  alt={location.photoAlt}
                  className="h-72 w-full object-cover md:h-80"
                  loading="lazy"
                />
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex gap-3">
                  <PinIcon className="h-5 w-5 flex-none text-espresso/70" />
                  <dd className="text-espresso/90">{location.address}</dd>
                </div>
                <div className="flex gap-3">
                  <WhatsAppIcon className="h-5 w-5 flex-none text-espresso/70" />
                  <dd className="text-espresso/90">{location.phone}</dd>
                </div>
                <div className="flex gap-3">
                  <img src="/assets/icons/clock.png" alt="" className="h-5 w-5 flex-none" />
                  <dd className="space-y-1 text-espresso/90">
                    {location.hours.map((row) => (
                      <p key={row.days}>
                        {row.days}: {row.time}
                      </p>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-blush pt-5">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gradient-to-r from-copper to-bronze px-4 py-2 text-xs font-semibold tracking-wide text-ivory"
                >
                  Book Appointment
                </a>
                <a
                  href={whatsAppLink(location.phoneHref)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-blush px-4 py-2 text-xs font-medium text-espresso hover:border-copper hover:text-copper"
                >
                  WhatsApp
                </a>
                <a
                  href={directionsLink(location.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-blush px-4 py-2 text-xs font-medium text-espresso hover:border-copper hover:text-copper"
                >
                  Get Directions
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
