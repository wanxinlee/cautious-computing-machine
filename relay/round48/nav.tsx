import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { BookRitualButton } from "./cta-buttons";
import { SOCIAL_LINKS } from "./social-icons";
import { BagIcon } from "./bag-icon";
import { ANNOUNCEMENT_BAR, getActivePromotions } from "@/lib/promotions-content";
import { useCart } from "@/lib/cart-context";
import { getSessionCustomer } from "@/lib/api/auth.functions";

const ANCHOR_LINKS = [{ id: "contact", label: "Contact" }];

const ROUTE_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Promotions", href: "/promotions" },
];

const SERVICE_LINKS = [
  { label: "Facial", href: "/services/facial" },
  { label: "Lash", href: "/services/lash" },
  { label: "Slimming Rituals", href: "/services/slimming" },
  { label: "Head Spa", href: "/services/head-spa" },
  { label: "Diode Hair Removal", href: "/services/diode-hair-removal" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isLoggedIn, setLoggedIn] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";
  const showAnnouncementBar = ANNOUNCEMENT_BAR.enabled && getActivePromotions().length > 0;
  const { itemCount, openDrawer } = useCart();

  useEffect(() => {
    getSessionCustomer()
      .then((result) => setLoggedIn(!!result.customer))
      .catch(() => setLoggedIn(false));
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(null);
      return;
    }

    const ids = ["about", "services", ...ANCHOR_LINKS.map((link) => link.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setServicesOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navLinkClass = (id: string) =>
    "relative text-sm font-medium tracking-wide transition-colors " +
    (isHome && activeSection === id ? "text-copper" : "text-espresso/90 hover:text-copper");

  const underlineClass = (id: string) =>
    "absolute -bottom-1.5 left-0 h-px bg-copper transition-all duration-300 " +
    (isHome && activeSection === id ? "w-full" : "w-0");

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      {showAnnouncementBar ? (
        <div className="bg-espresso px-5 py-2 text-center text-xs text-ivory/90">
          {ANNOUNCEMENT_BAR.message}{" "}
          <Link
            to={ANNOUNCEMENT_BAR.href}
            className="font-semibold text-champagne underline underline-offset-4 hover:text-ivory"
          >
            {ANNOUNCEMENT_BAR.linkLabel}
          </Link>
        </div>
      ) : null}

      <header
        className={
          "transition-colors duration-300 " +
          (scrolled ? "bg-ivory/90 shadow-[0_1px_0_0_rgba(91,57,43,0.08)] backdrop-blur" : "bg-transparent")
        }
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link to="/" className="flex flex-col items-start leading-none">
            <span className="font-display text-2xl text-cocoa md:text-[1.75rem]">The Beauty</span>
            <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.4em] text-taupe uppercase">
              Ritual
            </span>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-6 xl:flex">
            <Link to="/about" className={navLinkClass("about")}>
              About
              <span aria-hidden className={underlineClass("about")} />
            </Link>

            <div ref={servicesRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((value) => !value)}
                aria-expanded={servicesOpen}
                className={navLinkClass("services") + " flex items-center gap-1.5"}
              >
                Services
                <svg
                  viewBox="0 0 24 24"
                  className={
                    "h-3 w-3 transition-transform duration-200 " + (servicesOpen ? "rotate-180" : "")
                  }
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span aria-hidden className={underlineClass("services")} />
              </button>

              {servicesOpen ? (
                <div className="absolute top-full left-1/2 mt-3 w-64 -translate-x-1/2 rounded-2xl border border-blush bg-ivory p-2 shadow-[0_24px_48px_-24px_rgba(91,57,43,0.4)]">
                  {SERVICE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-sm text-espresso transition-colors hover:bg-cream hover:text-copper"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    to="/"
                    hash="services"
                    onClick={() => setServicesOpen(false)}
                    className="mt-1 block rounded-xl border-t border-blush px-4 pt-3.5 pb-2 text-xs font-medium tracking-wide text-taupe transition-colors hover:text-copper"
                  >
                    View all services
                  </Link>
                </div>
              ) : null}
            </div>

            {ROUTE_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium tracking-wide text-espresso/90 hover:text-copper"
              >
                {link.label}
              </Link>
            ))}

            {ANCHOR_LINKS.map((link) => (
              <Link key={link.id} to="/" hash={link.id} className={navLinkClass(link.id)}>
                {link.label}
                <span aria-hidden className={underlineClass(link.id)} />
              </Link>
            ))}

            <Link to="/membership" className="text-sm font-medium tracking-wide text-espresso/90 hover:text-copper">
              Membership
            </Link>
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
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

            <span aria-hidden className="h-5 w-px bg-blush" />

            <Link
              to={isLoggedIn ? "/account" : "/login"}
              className="text-sm font-medium tracking-wide text-espresso/90 hover:text-copper"
            >
              {isLoggedIn ? "My Account" : "Login"}
            </Link>

            <button
              type="button"
              aria-label="Open shopping bag"
              onClick={openDrawer}
              className="relative flex h-9 w-9 items-center justify-center text-espresso/90 hover:text-copper"
            >
              <BagIcon className="h-5 w-5" />
              {itemCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-copper px-1 text-[10px] font-semibold text-ivory">
                  {itemCount}
                </span>
              ) : null}
            </button>

            <BookRitualButton className="!px-6 !py-2.5 text-xs" />
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="ml-auto flex h-9 w-9 flex-col items-center justify-center gap-1.5 xl:hidden"
          >
            <span
              className={
                "h-px w-5 bg-espresso transition-transform duration-300 " +
                (open ? "translate-y-[3.5px] rotate-45" : "")
              }
            />
            <span
              className={
                "h-px w-5 bg-espresso transition-transform duration-300 " +
                (open ? "-translate-y-[3.5px] -rotate-45" : "")
              }
            />
          </button>
        </div>

        {open ? (
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-blush bg-ivory px-5 pb-6 xl:hidden">
            <nav className="flex flex-col gap-4 pt-4">
              <Link to="/about" onClick={() => setOpen(false)} className="text-sm font-medium text-espresso">
                About
              </Link>

              <p className="text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
                Services
              </p>
              {SERVICE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="pl-2 text-sm font-medium text-espresso"
                >
                  {link.label}
                </Link>
              ))}

              {ROUTE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-espresso"
                >
                  {link.label}
                </Link>
              ))}

              {ANCHOR_LINKS.map((link) => (
                <Link
                  key={link.id}
                  to="/"
                  hash={link.id}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-espresso"
                >
                  {link.label}
                </Link>
              ))}

              <Link to="/membership" onClick={() => setOpen(false)} className="text-sm font-medium text-espresso">
                Membership
              </Link>

              <div className="flex items-center gap-4 border-t border-blush pt-4">
                <Link
                  to={isLoggedIn ? "/account" : "/login"}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-espresso"
                >
                  {isLoggedIn ? "My Account" : "Login"}
                </Link>
                <span aria-hidden className="h-4 w-px bg-blush" />
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openDrawer();
                  }}
                  className="relative flex items-center gap-2 text-sm font-medium text-espresso"
                >
                  <BagIcon className="h-5 w-5" />
                  Bag
                  {itemCount > 0 ? (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-copper px-1 text-[10px] font-semibold text-ivory">
                      {itemCount}
                    </span>
                  ) : null}
                </button>
              </div>

              <div className="flex items-center gap-5 border-t border-blush pt-4">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center text-taupe transition-colors hover:text-copper"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>

              <BookRitualButton className="mt-2 w-fit" />
            </nav>
          </div>
        ) : null}
      </header>
    </div>
  );
}
