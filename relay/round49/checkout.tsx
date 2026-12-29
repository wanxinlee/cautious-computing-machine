import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | The Beauty Ritual" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  return (
    <main>
      <SiteNav />
      <div className="bg-ivory py-28 text-center md:py-32">
        <p className="text-sm text-taupe">Checkout is coming soon.</p>
      </div>
      <SiteFooter />
    </main>
  );
}
