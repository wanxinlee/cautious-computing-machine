import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { useCart } from "@/lib/cart-context";
import { formatCents } from "@/lib/money";
import { getDeliverySettings } from "@/lib/api/delivery.functions";
import type { DeliverySettingsView } from "@/lib/api/delivery.functions";
import { validateDiscountCode } from "@/lib/api/discounts.functions";
import type { AppliedDiscount } from "@/lib/api/discounts.functions";

export const Route = createFileRoute("/bag")({
  head: () => ({ meta: [{ title: "Your Bag | The Beauty Ritual" }] }),
  component: BagPage,
});

function BagPage() {
  const navigate = useNavigate();
  const { items, subtotalCents, updateItem, removeItem } = useCart();
  const [delivery, setDelivery] = useState<DeliverySettingsView | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [discount, setDiscount] = useState<AppliedDiscount | null>(null);
  const [discountError, setDiscountError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    getDeliverySettings().then(setDelivery);
  }, []);

  async function handleApplyCode(event: FormEvent) {
    event.preventDefault();
    if (!codeInput.trim()) return;
    setApplying(true);
    setDiscountError(null);
    try {
      const result = await validateDiscountCode({ data: { code: codeInput } });
      setDiscount(result);
    } catch (error) {
      setDiscount(null);
      setDiscountError(error instanceof Error ? error.message : "Could not apply this code.");
    } finally {
      setApplying(false);
    }
  }

  const discountCents = discount?.discountCents ?? 0;
  const afterDiscount = Math.max(0, subtotalCents - discountCents);
  const belowThreshold =
    !delivery?.freeDeliveryThresholdCents || afterDiscount < delivery.freeDeliveryThresholdCents;
  const deliveryFeeCents =
    delivery?.deliveryEnabled && belowThreshold && !discount?.freeDelivery ? delivery.deliveryFeeCents : 0;
  const totalCents = afterDiscount + deliveryFeeCents;

  function proceedToCheckout() {
    if (discount) {
      sessionStorage.setItem("tbr_discount_code", discount.code);
    } else {
      sessionStorage.removeItem("tbr_discount_code");
    }
    navigate({ to: "/checkout" });
  }

  return (
    <main>
      <SiteNav />
      <div className="bg-ivory pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <h1 className="font-display text-3xl text-cocoa md:text-4xl">Your Bag</h1>

          {items.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-blush bg-cream p-10 text-center">
              <p className="text-sm text-espresso/90">Your bag is empty.</p>
              <Link
                to="/shop"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr]">
              <div className="space-y-5">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4 rounded-2xl border border-blush bg-cream p-4">
                    <div className="h-24 w-24 flex-none overflow-hidden rounded-xl border border-blush bg-ivory">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-sm font-medium text-cocoa">{item.name}</p>
                        <p className="mt-0.5 text-xs text-taupe">{formatCents(item.unitPriceCents)} each</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-blush">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateItem(item.productId, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center text-sm text-espresso"
                          >
                            &minus;
                          </button>
                          <span className="w-7 text-center text-sm font-medium text-espresso">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateItem(item.productId, item.quantity + 1)}
                            disabled={item.quantity >= item.stockQuantity}
                            className="flex h-8 w-8 items-center justify-center text-sm text-espresso disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-cocoa">
                            {formatCents(item.lineTotalCents)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            className="text-xs font-medium text-taupe hover:text-copper"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <Link to="/shop" className="inline-block text-sm font-medium text-copper hover:underline">
                  &larr; Continue Shopping
                </Link>
              </div>

              <div className="h-fit rounded-2xl border border-blush bg-cream p-6">
                <h2 className="font-display text-xl text-cocoa">Order Summary</h2>

                <form onSubmit={handleApplyCode} className="mt-5 flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(event) => setCodeInput(event.target.value)}
                    placeholder="Discount code"
                    className="w-full rounded-full border border-blush bg-ivory px-4 py-2 text-sm text-espresso outline-none focus:border-copper"
                  />
                  <button
                    type="submit"
                    disabled={applying}
                    className="flex-none rounded-full border border-copper px-4 py-2 text-xs font-semibold text-copper hover:bg-copper hover:text-ivory disabled:opacity-50"
                  >
                    Apply
                  </button>
                </form>
                {discountError ? <p className="mt-2 text-xs text-copper">{discountError}</p> : null}
                {discount ? (
                  <p className="mt-2 text-xs text-espresso/80">
                    Code <span className="font-semibold">{discount.code}</span> applied.
                  </p>
                ) : null}

                <div className="mt-5 space-y-2.5 border-t border-blush pt-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-taupe">Subtotal</span>
                    <span className="text-espresso">{formatCents(subtotalCents)}</span>
                  </div>
                  {discount ? (
                    <div className="flex justify-between">
                      <span className="text-taupe">Discount</span>
                      <span className="text-copper">&minus;{formatCents(discountCents)}</span>
                    </div>
                  ) : null}
                  <div className="flex justify-between">
                    <span className="text-taupe">Delivery</span>
                    <span className="text-espresso">
                      {!delivery?.deliveryEnabled
                        ? "Self-collection only"
                        : deliveryFeeCents === 0
                          ? "Free"
                          : formatCents(deliveryFeeCents)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-blush pt-2.5 text-base font-semibold">
                    <span className="text-cocoa">Total</span>
                    <span className="text-cocoa">{formatCents(totalCents)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={proceedToCheckout}
                  className="mt-6 flex w-full items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
