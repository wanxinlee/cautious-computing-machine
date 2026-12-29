import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { loadStripe } from "@stripe/stripe-js";
import type { Stripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { useCart } from "@/lib/cart-context";
import { formatCents } from "@/lib/money";
import { getSessionCustomer } from "@/lib/api/auth.functions";
import { getDeliverySettings } from "@/lib/api/delivery.functions";
import type { DeliverySettingsView } from "@/lib/api/delivery.functions";
import { validateDiscountCode } from "@/lib/api/discounts.functions";
import type { AppliedDiscount } from "@/lib/api/discounts.functions";
import {
  createOrder,
  getStripePublishableKey,
  checkPaymentStatus,
} from "@/lib/api/checkout.functions";
import { LOCATIONS } from "@/lib/locations-data";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | The Beauty Ritual" }] }),
  component: CheckoutPage,
});

type Step = 1 | 2 | 3 | 4 | 5;

interface OrderResult {
  orderId: number;
  orderNumber: string;
  totalCents: number;
  clientSecret: string | null;
  paid: boolean;
}

let stripePromiseCache: Promise<Stripe | null> | null = null;
function getStripePromise(publishableKey: string) {
  if (!stripePromiseCache) stripePromiseCache = loadStripe(publishableKey);
  return stripePromiseCache;
}

function CheckoutPage() {
  const { items, subtotalCents, refresh } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [loadingCustomer, setLoadingCustomer] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [fulfillmentMethod, setFulfillmentMethod] = useState<"delivery" | "self_collection">(
    "self_collection",
  );
  const [recipientName, setRecipientName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [blockUnit, setBlockUnit] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [instructions, setInstructions] = useState("");
  const [collectionLocation, setCollectionLocation] = useState<"somerset" | "amk">("somerset");

  const [delivery, setDelivery] = useState<DeliverySettingsView | null>(null);
  const [discount, setDiscount] = useState<AppliedDiscount | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [order, setOrder] = useState<OrderResult | null>(null);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [publishableKey, setPublishableKey] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    getSessionCustomer().then(({ customer }) => {
      if (customer) {
        setIsLoggedIn(true);
        setFullName(`${customer.firstName} ${customer.lastName}`);
        setEmail(customer.email);
        setPhone(customer.phone);
      }
      setLoadingCustomer(false);
    });
    getDeliverySettings().then(setDelivery);
    getStripePublishableKey().then((res) => setPublishableKey(res.publishableKey));

    const savedCode = sessionStorage.getItem("tbr_discount_code");
    if (savedCode) {
      validateDiscountCode({ data: { code: savedCode } })
        .then(setDiscount)
        .catch(() => sessionStorage.removeItem("tbr_discount_code"));
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("redirect_status")) {
      const saved = sessionStorage.getItem("tbr_pending_order");
      if (saved) {
        const parsed = JSON.parse(saved) as OrderResult;
        setOrder(parsed);
        if (params.get("redirect_status") === "succeeded") {
          setStep(5);
        } else {
          setStep(4);
          setOrderError("Payment was not completed. Please try again.");
        }
      }
    }
  }, []);

  const discountCents = discount?.discountCents ?? 0;
  const afterDiscount = Math.max(0, subtotalCents - discountCents);
  const belowThreshold =
    !delivery?.freeDeliveryThresholdCents || afterDiscount < delivery.freeDeliveryThresholdCents;
  const deliveryFeeCents =
    fulfillmentMethod === "delivery" && delivery?.deliveryEnabled && belowThreshold && !discount?.freeDelivery
      ? delivery.deliveryFeeCents
      : 0;
  const totalCents = afterDiscount + deliveryFeeCents;

  const canContinueStep1 = fullName.trim() && email.trim() && phone.trim();
  const canContinueStep2 =
    fulfillmentMethod === "self_collection" ||
    (recipientName.trim() && contactNumber.trim() && streetAddress.trim() && blockUnit.trim() && postalCode.trim());

  async function handlePlaceOrder() {
    setPlacingOrder(true);
    setOrderError(null);
    try {
      const result = await createOrder({
        data: {
          customer: { fullName, email, phone },
          fulfillment:
            fulfillmentMethod === "delivery"
              ? {
                  method: "delivery",
                  address: {
                    recipientName,
                    contactNumber,
                    streetAddress,
                    blockUnit,
                    postalCode,
                    instructions: instructions || undefined,
                  },
                }
              : { method: "self_collection", location: collectionLocation },
          discountCode: discount?.code,
          agreedToTerms: true,
        },
      });
      setOrder(result);
      sessionStorage.setItem("tbr_pending_order", JSON.stringify(result));
      sessionStorage.removeItem("tbr_discount_code");
      refresh();
      if (result.paid) {
        setStep(5);
      } else {
        setStep(4);
      }
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : "Could not place your order.");
    } finally {
      setPlacingOrder(false);
    }
  }

  if (items.length === 0 && step < 5) {
    return (
      <main>
        <SiteNav />
        <div className="bg-ivory py-28 text-center md:py-32">
          <p className="text-sm text-taupe">Your bag is empty.</p>
          <Link
            to="/shop"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg"
          >
            Continue Shopping
          </Link>
        </div>
        <SiteFooter />
      </main>
    );
  }

  return (
    <main>
      <SiteNav />
      <div className="bg-ivory pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <h1 className="font-display text-3xl text-cocoa md:text-4xl">Checkout</h1>

          <ol className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-taupe">
            {["Your Info", "Delivery", "Review", "Payment", "Confirmation"].map((label, index) => (
              <li
                key={label}
                className={
                  "flex items-center gap-1.5 " + (step === index + 1 ? "text-copper" : "")
                }
              >
                <span
                  className={
                    "flex h-5 w-5 items-center justify-center rounded-full border text-xs " +
                    (step > index + 1
                      ? "border-copper bg-copper text-ivory"
                      : step === index + 1
                        ? "border-copper text-copper"
                        : "border-blush text-taupe")
                  }
                >
                  {index + 1}
                </span>
                {label}
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-2xl border border-blush bg-cream p-6 md:p-8">
            {step === 1 && !loadingCustomer ? (
              <div>
                <h2 className="font-display text-xl text-cocoa">Your Information</h2>
                {!isLoggedIn ? (
                  <p className="mt-2 text-xs text-espresso/80">
                    <Link to="/login" search={{ redirect: "/checkout" }} className="text-copper hover:underline">
                      Log in
                    </Link>{" "}
                    for a faster checkout, or continue as a guest below.
                  </p>
                ) : null}
                <div className="mt-5 space-y-4">
                  <input
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                  />
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="Mobile number"
                    className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                  />
                </div>
                <button
                  type="button"
                  disabled={!canContinueStep1}
                  onClick={() => setStep(2)}
                  className="mt-6 w-full rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Continue to Delivery
                </button>
              </div>
            ) : null}

            {step === 2 ? (
              <div>
                <h2 className="font-display text-xl text-cocoa">Delivery or Self-Collection</h2>
                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMethod("self_collection")}
                    className={
                      "flex-1 rounded-xl border px-4 py-3 text-sm font-medium " +
                      (fulfillmentMethod === "self_collection"
                        ? "border-copper bg-ivory text-copper"
                        : "border-blush text-espresso")
                    }
                  >
                    Self-Collection (Free)
                  </button>
                  <button
                    type="button"
                    disabled={!delivery?.deliveryEnabled}
                    onClick={() => setFulfillmentMethod("delivery")}
                    className={
                      "flex-1 rounded-xl border px-4 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 " +
                      (fulfillmentMethod === "delivery"
                        ? "border-copper bg-ivory text-copper"
                        : "border-blush text-espresso")
                    }
                  >
                    Singapore Delivery
                  </button>
                </div>

                {fulfillmentMethod === "self_collection" ? (
                  <div className="mt-5 space-y-3">
                    {LOCATIONS.map((location) => {
                      const key = location.name.startsWith("Somerset") ? "somerset" : "amk";
                      return (
                        <button
                          key={location.name}
                          type="button"
                          onClick={() => setCollectionLocation(key)}
                          className={
                            "w-full rounded-xl border p-4 text-left text-sm " +
                            (collectionLocation === key ? "border-copper bg-ivory" : "border-blush bg-ivory/60")
                          }
                        >
                          <p className="font-medium text-cocoa">The Beauty Ritual {location.name}</p>
                          <p className="mt-1 text-xs text-espresso/80">{location.address}</p>
                          {location.hours.map((h) => (
                            <p key={h.days} className="text-xs text-taupe">
                              {h.days}: {h.time}
                            </p>
                          ))}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    <input
                      value={recipientName}
                      onChange={(event) => setRecipientName(event.target.value)}
                      placeholder="Recipient name"
                      className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                    />
                    <input
                      value={contactNumber}
                      onChange={(event) => setContactNumber(event.target.value)}
                      placeholder="Contact number"
                      className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                    />
                    <input
                      value={streetAddress}
                      onChange={(event) => setStreetAddress(event.target.value)}
                      placeholder="Street address"
                      className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                    />
                    <div className="flex gap-3">
                      <input
                        value={blockUnit}
                        onChange={(event) => setBlockUnit(event.target.value)}
                        placeholder="Block & unit number"
                        className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                      />
                      <input
                        value={postalCode}
                        onChange={(event) => setPostalCode(event.target.value)}
                        placeholder="Postal code"
                        className="w-full rounded-full border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                      />
                    </div>
                    <textarea
                      value={instructions}
                      onChange={(event) => setInstructions(event.target.value)}
                      placeholder="Delivery instructions (optional)"
                      rows={2}
                      className="w-full rounded-2xl border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso outline-none focus:border-copper"
                    />
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-full border border-blush px-6 py-3 text-sm font-medium text-espresso"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!canContinueStep2}
                    onClick={() => setStep(3)}
                    className="flex-1 rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div>
                <h2 className="font-display text-xl text-cocoa">Order Review</h2>

                <div className="mt-5 space-y-3">
                  {items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-espresso">
                        {item.name} &times; {item.quantity}
                      </span>
                      <span className="text-espresso">{formatCents(item.lineTotalCents)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-2 border-t border-blush pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-taupe">Subtotal</span>
                    <span className="text-espresso">{formatCents(subtotalCents)}</span>
                  </div>
                  {discount ? (
                    <div className="flex justify-between">
                      <span className="text-taupe">Discount ({discount.code})</span>
                      <span className="text-copper">&minus;{formatCents(discountCents)}</span>
                    </div>
                  ) : null}
                  <div className="flex justify-between">
                    <span className="text-taupe">
                      {fulfillmentMethod === "delivery" ? "Delivery" : "Self-Collection"}
                    </span>
                    <span className="text-espresso">
                      {fulfillmentMethod === "self_collection"
                        ? "Free"
                        : deliveryFeeCents === 0
                          ? "Free"
                          : formatCents(deliveryFeeCents)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-blush pt-2 text-base font-semibold">
                    <span className="text-cocoa">Total Payable</span>
                    <span className="text-cocoa">{formatCents(totalCents)}</span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-blush bg-ivory p-4 text-xs text-espresso/85">
                  <p>
                    <span className="font-semibold">Contact:</span> {fullName} &middot; {email} &middot; {phone}
                  </p>
                  <p className="mt-1">
                    <span className="font-semibold">
                      {fulfillmentMethod === "delivery" ? "Delivering to:" : "Collecting from:"}
                    </span>{" "}
                    {fulfillmentMethod === "delivery"
                      ? `${streetAddress}, ${blockUnit}, Singapore ${postalCode}`
                      : `The Beauty Ritual ${collectionLocation === "somerset" ? "Somerset" : "Ang Mo Kio"}`}
                  </p>
                </div>

                <label className="mt-5 flex items-start gap-2 text-xs text-espresso/85">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(event) => setAgreedToTerms(event.target.checked)}
                    className="mt-0.5"
                  />
                  <span>
                    I agree to the{" "}
                    <a href="/terms" className="text-copper hover:underline">
                      Terms &amp; Conditions
                    </a>{" "}
                    applicable to this purchase.
                  </span>
                </label>

                {orderError ? <p className="mt-3 text-xs text-copper">{orderError}</p> : null}

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="rounded-full border border-blush px-6 py-3 text-sm font-medium text-espresso"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!agreedToTerms || placingOrder}
                    onClick={handlePlaceOrder}
                    className="flex-1 rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {placingOrder ? "Placing Order…" : "Proceed to Payment"}
                  </button>
                </div>
              </div>
            ) : null}

            {step === 4 && order ? (
              <PaymentStep
                order={order}
                publishableKey={publishableKey}
                orderError={orderError}
                onBack={() => setStep(3)}
              />
            ) : null}

            {step === 5 && order ? <ConfirmationStep order={order} /> : null}
          </div>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}

function PaymentStep({
  order,
  publishableKey,
  orderError,
  onBack,
}: {
  order: OrderResult;
  publishableKey: string | null | undefined;
  orderError: string | null;
  onBack: () => void;
}) {
  const clientSecret = order.clientSecret;

  return (
    <div>
      <h2 className="font-display text-xl text-cocoa">Payment</h2>
      <p className="mt-2 text-xs text-taupe">
        Order {order.orderNumber} &middot; Amount due {formatCents(order.totalCents)}
      </p>
      {orderError ? <p className="mt-3 text-xs text-copper">{orderError}</p> : null}

      {publishableKey === undefined ? (
        <p className="mt-5 text-sm text-taupe">Loading payment form…</p>
      ) : !publishableKey || !clientSecret ? (
        <div className="mt-5 rounded-xl border border-blush bg-ivory p-4 text-sm text-espresso/85">
          Payment processing is not yet configured for this website. A Stripe account needs to be connected
          before customers can pay online. Your order {order.orderNumber} has been saved with payment
          pending.
        </div>
      ) : (
        <Elements stripe={getStripePromise(publishableKey)} options={{ clientSecret }}>
          <StripePaymentForm order={order} onBack={onBack} />
        </Elements>
      )}
    </div>
  );
}

function StripePaymentForm({ order, onBack }: { order: OrderResult; onBack: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setError(null);

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout`,
      },
    });

    if (confirmError) {
      setError(confirmError.message ?? "Payment could not be completed.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <PaymentElement />
      {error ? <p className="mt-3 text-xs text-copper">{error}</p> : null}
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-blush px-6 py-3 text-sm font-medium text-espresso"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!stripe || submitting}
          className="flex-1 rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Processing…" : `Pay ${formatCents(order.totalCents)}`}
        </button>
      </div>
    </form>
  );
}

function ConfirmationStep({ order }: { order: OrderResult }) {
  const [paymentStatus, setPaymentStatus] = useState<string>(order.clientSecret ? "checking" : "paid");

  useEffect(() => {
    if (!order.clientSecret) return;
    checkPaymentStatus({ data: { orderNumber: order.orderNumber } })
      .then((res) => setPaymentStatus(res.paymentStatus))
      .catch(() => setPaymentStatus("pending"));
  }, [order.orderNumber, order.clientSecret]);

  return (
    <div className="text-center">
      <h2 className="font-display text-2xl text-cocoa">Thank you for your order</h2>
      <p className="mt-3 text-sm text-espresso/85">
        Order number <span className="font-semibold">{order.orderNumber}</span>
      </p>
      <p className="mt-1 text-sm text-espresso/85">Total: {formatCents(order.totalCents)}</p>
      <p className="mt-2 text-xs text-taupe">
        {paymentStatus === "paid"
          ? "Payment received."
          : paymentStatus === "checking"
            ? "Confirming payment…"
            : "Payment pending confirmation."}
      </p>
      <Link
        to="/shop"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
