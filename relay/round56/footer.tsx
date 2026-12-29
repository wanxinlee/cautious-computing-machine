import { Link } from "@tanstack/react-router";

import { BookRitualButton } from "./cta-buttons";
import { SOCIAL_LINKS } from "./social-icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-blush bg-ivory py-12">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr_auto] md:gap-10">
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
            <Link to="/" className="flex flex-col items-center leading-none md:items-start">
              <span className="font-display text-2xl text-cocoa">The Beauty</span>
              <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.4em] text-taupe uppercase">
                Ritual
              </span>
            </Link>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-taupe transition-colors hover:text-copper"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-espresso/90">
            <Link to="/about" className="hover:text-copper">About</Link>
            <Link to="/" hash="services" className="hover:text-copper">Services</Link>
            <Link to="/shop" className="hover:text-copper">Shop</Link>
            <Link to="/promotions" className="hover:text-copper">Promotions</Link>
            <Link to="/" hash="contact" className="hover:text-copper">Contact</Link>
            <Link to="/membership" className="hover:text-copper">Membership</Link>
          </nav>

          <div className="flex justify-center md:justify-end">
            <BookRitualButton className="!px-6 !py-2.5 whitespace-nowrap text-xs" />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-blush pt-6 text-xs text-taupe md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} The Beauty Ritual, Singapore. All rights reserved.</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-copper">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-copper">Terms & Conditions</Link>
            <Link to="/shipping" className="hover:text-copper">Shipping & Delivery</Link>
            <Link to="/returns" className="hover:text-copper">Returns & Refund</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
