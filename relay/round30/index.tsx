import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Services } from "@/components/site/services";
import { ReviewsCarousel } from "@/components/site/reviews-carousel";
import { Shop } from "@/components/site/shop";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/footer";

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
      <About />
      <Services />
      <ReviewsCarousel />
      <Shop />
      <Contact />
      <SiteFooter />
    </main>
  );
}
