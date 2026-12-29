import { Link } from "@tanstack/react-router";

import { useCart } from "@/lib/cart-context";
import { formatCents } from "@/lib/money";

export function CartDrawer() {
  const { items, subtotalCents, isDrawerOpen, closeDrawer, updateItem, removeItem } = useCart();

  return (
    <div
      aria-hidden={!isDrawerOpen}
      className={
        "fixed inset-0 z-[60] transition-opacity duration-300 " +
        (isDrawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0")
      }
    >
      <button
        type="button"
        aria-label="Close bag"
        onClick={closeDrawer}
        className="absolute inset-0 bg-cocoa/40"
      />

      <div
        className={
          "absolute top-0 right-0 flex h-full w-full max-w-sm flex-col bg-ivory shadow-[0_0_60px_rgba(0,0,0,0.25)] transition-transform duration-300 " +
          (isDrawerOpen ? "translate-x-0" : "translate-x-full")
        }
      >
        <div className="flex items-center justify-between border-b border-blush px-6 py-5">
          <p className="font-display text-xl text-cocoa">Your Bag</p>
          <button
            type="button"
            aria-label="Close"
            onClick={closeDrawer}
            className="flex h-8 w-8 items-center justify-center rounded-full text-espresso hover:bg-cream"
          >
            &times;
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <p className="mt-8 text-center text-sm text-taupe">Your bag is empty.</p>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-4">
                  <div className="h-20 w-20 flex-none overflow-hidden rounded-xl border border-blush bg-cream">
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
                          className="flex h-7 w-7 items-center justify-center text-sm text-espresso"
                        >
                          &minus;
                        </button>
                        <span className="w-6 text-center text-xs font-medium text-espresso">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateItem(item.productId, item.quantity + 1)}
                          disabled={item.quantity >= item.stockQuantity}
                          className="flex h-7 w-7 items-center justify-center text-sm text-espresso disabled:opacity-30"
                        >
                          +
                        </button>
                      </div>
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
              ))}
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-blush px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-taupe">Subtotal</span>
              <span className="font-medium text-cocoa">{formatCents(subtotalCents)}</span>
            </div>
            <p className="mt-1 text-xs text-taupe">Delivery charges calculated at checkout.</p>

            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                to="/bag"
                onClick={closeDrawer}
                className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md transition-shadow duration-300 hover:shadow-lg"
              >
                View Bag &amp; Checkout
              </Link>
              <button
                type="button"
                onClick={closeDrawer}
                className="text-center text-xs font-medium text-taupe hover:text-copper"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
