import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { PromotionsSection } from "@/components/site/promotions-section";
import { Services } from "@/components/site/services";
import { FeaturedTreatments } from "@/components/site/featured-treatments";
import { About } from "@/components/site/about";
import { ReviewsCarousel } from "@/components/site/reviews-carousel";
import { Contact } from "@/components/site/contact";
import { ContactFormSection } from "@/components/site/contact-form-section";
import { SiteFooter } from "@/components/site/footer";
import { MobileStickyBar } from "@/components/site/mobile-sticky-bar";

export const Route = createFileRoute("/")({
  // No title/description here on purpose: the home page inherits the site's
  // editable page metadata from the root route (title/favicon/og), so a shared
  // link to "/" shows the owner's values. Add a `head` here only to give a
  // SPECIFIC page its own title/description.
  component: Index,
});

function Index() {
  return (
    <main>
      <SiteNav />
      <Hero />
      <PromotionsSection />
      <Services />
      <FeaturedTreatments />
      <About />
      <ReviewsCarousel />
      <Contact />
      <ContactFormSection />
      <SiteFooter />
      <div aria-hidden className="h-16 md:hidden" />
      <MobileStickyBar />
    </main>
  );
}
