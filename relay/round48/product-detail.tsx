import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";

import { SiteNav } from "./nav";
import { SiteFooter } from "./footer";
import { Reveal } from "./cta-buttons";
import { ProductGallery } from "./product-gallery";
import { PRODUCTS } from "@/lib/products-data";
import type { ProductDetail } from "@/lib/products-data";
import { useCart } from "@/lib/cart-context";
import { formatCents } from "@/lib/money";
import { getProductCommerceInfo } from "@/lib/api/products.functions";
import type { ProductCommerceInfo } from "@/lib/api/products.functions";

export function ProductDetailLayout({ product }: { product: ProductDetail }) {
  const {
    eyebrow,
    name,
    tagline,
    images,
    intro,
    benefits,
    keyIngredients,
    ingredients,
    howToUse,
    goodToKnow,
    notRecommendedFor,
    disclaimer,
  } = product;

  const navigate = useNavigate();
  const { addItem, isAdding } = useCart();
  const [qty, setQty] = useState(1);
  const [commerce, setCommerce] = useState<ProductCommerceInfo | null>(null);

  useEffect(() => {
    getProductCommerceInfo({ data: { slug: product.slug } }).then(setCommerce);
  }, [product.slug]);

  const stockQuantity = commerce?.stockQuantity ?? 0;
  const inStock = stockQuantity > 0;
  const unitPriceCents = commerce?.priceCents ?? 0;
  const totalPrice = formatCents(unitPriceCents * qty);
  const relatedProducts = PRODUCTS.filter((item) => item.slug !== product.slug);

  async function handleAddToBag() {
    if (!commerce) return;
    await addItem(commerce.id, qty);
  }

  async function handleBuyNow() {
    if (!commerce) return;
    await addItem(commerce.id, qty);
    navigate({ to: "/bag" });
  }

  return (
    <main>
      <SiteNav />

      <section className="bg-ivory pt-28 pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Link
            to="/shop"
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-taupe hover:text-espresso"
          >
            &larr; All Products
          </Link>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
            <Reveal>
              <ProductGallery images={images} name={name} />
            </Reveal>

            <Reveal delay={0.05}>
              <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
                {eyebrow}
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.06] text-cocoa md:text-5xl">
                {name}
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-espresso/85">
                {tagline}
              </p>

              <div className="mt-7 flex items-baseline gap-3">
                <span className="font-display text-3xl text-cocoa">
                  {commerce ? formatCents(commerce.priceCents) : "—"}
                </span>
                <span className="text-sm text-taupe">/ {product.size}</span>
              </div>

              <p className={"mt-2 text-xs font-medium " + (inStock ? "text-taupe" : "text-copper")}>
                {commerce === null
                  ? "Checking availability…"
                  : inStock
                    ? stockQuantity <= 5
                      ? `Low stock — only ${stockQuantity} left`
                      : "In stock"
                    : "Out of stock"}
              </p>

              <div className="mt-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
                  Quantity
                </p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center rounded-full border border-blush">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((value) => Math.max(1, value - 1))}
                      className="flex h-10 w-10 items-center justify-center text-lg text-espresso disabled:opacity-30"
                      disabled={qty <= 1}
                    >
                      &minus;
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-espresso">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((value) => Math.min(stockQuantity || 99, value + 1))}
                      className="flex h-10 w-10 items-center justify-center text-lg text-espresso"
                    >
                      +
                    </button>
                  </div>
                  {qty > 1 ? <span className="text-sm text-taupe">Total {totalPrice}</span> : null}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  disabled={!inStock || isAdding}
                  className="flex flex-1 items-center justify-center rounded-full border-2 border-copper px-6 py-3 text-sm font-semibold tracking-wide text-copper transition-colors hover:bg-copper hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isAdding ? "Adding…" : "Add to Bag"}
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!inStock || isAdding}
                  className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md transition-shadow duration-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Buy Now
                </button>
              </div>

              <div className="mt-6 rounded-xl border border-blush bg-cream p-4 text-xs leading-relaxed text-espresso/85">
                <p className="font-semibold text-espresso">Delivery &amp; Collection</p>
                <p className="mt-1.5">
                  Singapore delivery available at checkout, or collect free of charge from our Somerset
                  or Ang Mo Kio studios.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
          <div>
            <Reveal>
              <h2 className="font-display text-3xl text-cocoa md:text-4xl">About this product</h2>
              {intro.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-relaxed text-espresso/90">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.05} className="mt-12">
              <h3 className="font-display text-2xl text-cocoa">How to use</h3>
              <ol className="mt-5 space-y-4">
                {howToUse.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="font-display text-xl text-copper">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1 text-sm leading-relaxed text-espresso/90">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {keyIngredients && keyIngredients.length > 0 ? (
              <Reveal delay={0.08} className="mt-12">
                <h3 className="font-display text-2xl text-cocoa">Key ingredients</h3>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {keyIngredients.map((item) => (
                    <div key={item.name} className="rounded-xl border border-blush bg-ivory p-5">
                      <p className="font-display text-lg text-cocoa">{item.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-espresso/80">{item.note}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : null}

            {ingredients && ingredients.length > 0 ? (
              <Reveal delay={0.1} className="mt-10">
                <h3 className="font-display text-xl text-cocoa">Full ingredient list</h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/80">
                  {ingredients.join(", ")}.
                </p>
              </Reveal>
            ) : null}
          </div>

          <div>
            <Reveal className="rounded-2xl border border-blush bg-ivory p-8">
              <h3 className="font-display text-xl text-cocoa">Key benefits</h3>
              <ul className="mt-5 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-sm leading-relaxed text-espresso/90">
                    <span aria-hidden className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-copper" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="mt-6 rounded-2xl border border-blush bg-ivory p-8">
              <h3 className="font-display text-xl text-cocoa">Good to know</h3>
              <dl className="mt-5 space-y-4">
                {goodToKnow.map((item) => (
                  <div key={item.label} className="flex justify-between gap-4 text-sm">
                    <dt className="flex-none text-taupe">{item.label}</dt>
                    <dd className="text-right font-medium text-espresso">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {notRecommendedFor && notRecommendedFor.length > 0 ? (
              <Reveal delay={0.1} className="mt-6 rounded-2xl border border-blush bg-ivory p-8">
                <h3 className="font-display text-xl text-cocoa">Not recommended for</h3>
                <ul className="mt-5 space-y-3">
                  {notRecommendedFor.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-espresso/90">
                      <span aria-hidden className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-taupe" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </div>

        {disclaimer ? (
          <div className="mx-auto mt-4 max-w-6xl px-5 md:px-8">
            <p className="text-xs leading-relaxed text-taupe">{disclaimer}</p>
          </div>
        ) : null}
      </section>

      {relatedProducts.length > 0 ? (
        <section className="bg-ivory py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h3 className="font-display text-2xl text-cocoa md:text-3xl">You may also like</h3>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
              {relatedProducts.map((item) => (
                <Link key={item.slug} to={item.href} className="group block">
                  <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-blush bg-cream p-5">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-3 text-sm font-medium text-cocoa transition-colors group-hover:text-copper">
                    {item.name}
                  </p>
                  <p className="text-sm text-taupe">{item.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter />
    </main>
  );
}
