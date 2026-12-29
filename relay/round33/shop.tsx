import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { Shop as ShopSection } from "@/components/site/shop";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop | The Beauty Ritual" },
      {
        name: "description",
        content: "Take-home products from The Beauty Ritual, Singapore.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <main>
      <SiteNav />
      <div className="pt-28 md:pt-32">
        <ShopSection />
      </div>
      <SiteFooter />
    </main>
  );
}
