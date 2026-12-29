import { Link } from "@tanstack/react-router";

import { BookRitualButton } from "./cta-buttons";

export function SiteFooter() {
  return (
    <footer className="border-t border-blush bg-ivory py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <Link to="/" className="flex flex-col items-start leading-none">
            <span className="font-display text-2xl text-cocoa">The Beauty</span>
            <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.4em] text-taupe uppercase">
              Ritual
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">
            Quiet luxury. Real care. Confident transformation.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-espresso/90">
          <Link to="/about" className="hover:text-copper">About</Link>
          <Link to="/" hash="services" className="hover:text-copper">Services</Link>
          <Link to="/services/lash" className="hover:text-copper">Lash</Link>
          <Link to="/services/slimming" className="hover:text-copper">Slimming</Link>
          <Link to="/membership" className="hover:text-copper">Membership</Link>
          <Link to="/promotions" className="hover:text-copper">Promotions</Link>
          <Link to="/shop" className="hover:text-copper">Shop</Link>
          <Link to="/" hash="contact" className="hover:text-copper">Contact</Link>
        </nav>

        <BookRitualButton />
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-5 md:px-8">
        <p className="border-t border-blush pt-6 text-xs text-taupe">
          &copy; {new Date().getFullYear()} The Beauty Ritual, Singapore. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
