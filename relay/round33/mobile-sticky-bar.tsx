import { useState } from "react";

import { BOOKING_URL } from "./cta-buttons";
import { LOCATIONS } from "@/lib/locations-data";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.12-2.9-6.99A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.11 0 4.09.82 5.58 2.31a7.9 7.9 0 0 1 2.32 5.92c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.15.82.84-3.07-.2-.32a8.17 8.17 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.24-8.24zm-4.42 4.7c-.17 0-.44.06-.67.32-.23.26-.88.86-.88 2.1 0 1.23.9 2.42 1.03 2.59.13.17 1.77 2.81 4.4 3.83 2.18.85 2.62.68 3.1.64.47-.04 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.06-.11-.23-.17-.48-.3-.26-.13-1.52-.75-1.76-.84-.23-.08-.4-.13-.57.13-.17.26-.65.84-.8 1.01-.15.17-.3.19-.55.06-.26-.13-1.08-.4-2.06-1.27-.76-.68-1.27-1.51-1.42-1.77-.15-.26-.02-.4.11-.53.11-.11.26-.3.38-.45.13-.15.17-.26.26-.43.08-.17.04-.32-.02-.45-.06-.13-.57-1.4-.79-1.92-.21-.5-.42-.44-.57-.44z" />
    </svg>
  );
}

function whatsAppLink(phoneHref: string) {
  return `https://wa.me/${phoneHref.replace("+", "")}`;
}

export function MobileStickyBar() {
  const [choosingOutlet, setChoosingOutlet] = useState(false);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-blush bg-ivory/95 px-4 py-3 backdrop-blur md:hidden">
      {choosingOutlet ? (
        <div className="absolute inset-x-4 bottom-full mb-2 overflow-hidden rounded-xl border border-blush bg-ivory shadow-[0_12px_32px_-16px_rgba(91,57,43,0.4)]">
          {LOCATIONS.map((location) => (
            <a
              key={location.name}
              href={whatsAppLink(location.phoneHref)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setChoosingOutlet(false)}
              className="block border-b border-blush/60 px-4 py-3 text-sm font-medium text-espresso last:border-b-0 hover:text-copper"
            >
              WhatsApp {location.name}
            </a>
          ))}
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setChoosingOutlet((value) => !value)}
          aria-expanded={choosingOutlet}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-blush px-4 py-3 text-sm font-semibold text-espresso"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </button>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-4 py-3 text-sm font-semibold text-ivory"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}
