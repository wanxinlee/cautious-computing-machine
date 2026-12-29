import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { listProducts } from "@/lib/api/products.functions";
import type { ProductListItem } from "@/lib/api/products.functions";
import { useCart } from "@/lib/cart-context";
import { formatCents } from "@/lib/money";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop | The Beauty Ritual" },
      { name: "description", content: "Take-home products from The Beauty Ritual, Singapore." },
    ],
  }),
  component: ShopPage,
});

type SortOption = "newest" | "price-asc" | "price-desc";

function ShopPage() {
  const [products, setProducts] = useState<ProductListItem[] | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const { addItem, isAdding } = useCart();
  const [addingId, setAddingId] = useState<number | null>(null);

  useEffect(() => {
    listProducts().then(setProducts);
  }, []);

  const categories = useMemo(() => {
    if (!products) return [];
    return Array.from(new Set(products.map((p) => p.category).filter((c): c is string => !!c)));
  }, [products]);

  const visibleProducts = useMemo(() => {
    if (!products) return [];
    let list = products;
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (search.trim()) {
      const query = search.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(query));
    }
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.priceCents - b.priceCents);
    else if (sort === "price-desc") sorted.sort((a, b) => b.priceCents - a.priceCents);
    else sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return sorted;
  }, [products, category, search, sort]);

  async function handleAddToBag(id: number) {
    setAddingId(id);
    await addItem(id, 1);
    setAddingId(null);
  }

  return (
    <main>
      <SiteNav />
      <div className="bg-ivory pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">Shop</p>
          <h1 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">Take the ritual home</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso/80">
            A small edit of the products we carry, for the days between visits.
          </p>

          <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              className="w-full max-w-xs rounded-full border border-blush bg-cream px-4 py-2 text-sm text-espresso outline-none focus:border-copper md:w-64"
            />
            <div className="flex flex-wrap items-center gap-3">
              {categories.length > 1 ? (
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="rounded-full border border-blush bg-cream px-4 py-2 text-sm text-espresso outline-none focus:border-copper"
                >
                  <option value="all">All Categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              ) : null}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="rounded-full border border-blush bg-cream px-4 py-2 text-sm text-espresso outline-none focus:border-copper"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {products === null ? (
            <p className="mt-16 text-center text-sm text-taupe">Loading products…</p>
          ) : visibleProducts.length === 0 ? (
            <p className="mt-16 text-center text-sm text-taupe">No products match your search.</p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => {
                const inStock = product.stockQuantity > 0;
                const href = `/shop/${product.slug}`;
                return (
                  <div
                    key={product.id}
                    className="group flex flex-col rounded-2xl border border-blush bg-cream p-5"
                  >
                    <Link to={href} className="block">
                      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-blush bg-ivory p-5">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : null}
                      </div>
                    </Link>

                    <Link to={href} className="mt-4 block">
                      <p className="text-sm font-medium text-cocoa transition-colors group-hover:text-copper">
                        {product.name}
                      </p>
                    </Link>

                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="font-display text-lg text-cocoa">
                        {formatCents(product.priceCents)}
                      </span>
                      {product.compareAtPriceCents ? (
                        <span className="text-xs text-taupe line-through">
                          {formatCents(product.compareAtPriceCents)}
                        </span>
                      ) : null}
                    </div>

                    <p className={"mt-1 text-xs " + (inStock ? "text-taupe" : "text-copper")}>
                      {inStock ? (product.stockQuantity <= 5 ? "Low stock" : "In stock") : "Out of stock"}
                    </p>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!inStock || (isAdding && addingId === product.id)}
                        onClick={() => handleAddToBag(product.id)}
                        className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-4 py-2 text-xs font-semibold tracking-wide text-ivory shadow-md transition-shadow hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {addingId === product.id ? "Adding…" : "Add to Bag"}
                      </button>
                      <Link
                        to={href}
                        className="flex items-center justify-center rounded-full border border-blush px-4 py-2 text-xs font-medium text-espresso hover:border-copper hover:text-copper"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
