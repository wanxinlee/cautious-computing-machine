import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { getSessionAdmin, adminLogout } from "@/lib/api/admin-auth.functions";
import {
  listProductsAdmin,
  createProduct,
  updateProduct,
  setProductPublished,
  addProductImage,
  removeProductImage,
} from "@/lib/api/admin-products.functions";
import type { AdminProductRow } from "@/lib/api/admin-products.functions";
import {
  listOrdersAdmin,
  updateOrderFulfillment,
  refundOrder,
  exportOrdersCsv,
} from "@/lib/api/admin-orders.functions";
import type { AdminOrderRow } from "@/lib/api/admin-orders.functions";
import { listCustomersAdmin, getCustomerDetailAdmin } from "@/lib/api/admin-customers.functions";
import type { AdminCustomerRow, AdminCustomerOrderSummary } from "@/lib/api/admin-customers.functions";
import {
  listDiscountCodesAdmin,
  createDiscountCode,
  updateDiscountCode,
  deleteDiscountCode,
} from "@/lib/api/admin-discounts.functions";
import type { AdminDiscountRow } from "@/lib/api/admin-discounts.functions";
import { getDeliverySettingsAdmin, updateDeliverySettings } from "@/lib/api/admin-delivery.functions";
import { getSalesOverview } from "@/lib/api/admin-sales.functions";
import type { SalesOverview } from "@/lib/api/admin-sales.functions";
import { formatCents } from "@/lib/money";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard | The Beauty Ritual" }] }),
  component: AdminDashboardPage,
});

type AdminSession = { id: number; email: string; role: string };
type Tab = "sales" | "products" | "orders" | "customers" | "promotions" | "delivery";

const TABS: { id: Tab; label: string }[] = [
  { id: "sales", label: "Sales Overview" },
  { id: "products", label: "Products" },
  { id: "orders", label: "Orders" },
  { id: "customers", label: "Customers" },
  { id: "promotions", label: "Promotions" },
  { id: "delivery", label: "Delivery Settings" },
];

const INPUT_CLASS = "rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso";
const BTN_PRIMARY =
  "rounded-full bg-gradient-to-r from-copper to-bronze px-5 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg disabled:opacity-60";
const BTN_SECONDARY = "rounded-full border border-blush px-5 py-2.5 text-sm font-medium text-espresso hover:border-copper";

function AdminDashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<AdminSession | null | "loading">("loading");
  const [tab, setTab] = useState<Tab>("sales");

  useEffect(() => {
    getSessionAdmin()
      .then((res) => {
        if (!res.admin) {
          navigate({ to: "/admin/login" });
          return;
        }
        setAdmin(res.admin);
      })
      .catch(() => navigate({ to: "/admin/login" }));
  }, [navigate]);

  async function handleLogout() {
    await adminLogout();
    navigate({ to: "/admin/login" });
  }

  if (admin === "loading" || !admin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ivory">
        <p className="text-sm text-taupe">Loading…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ivory">
      <div className="border-b border-blush bg-cream px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">The Beauty Ritual</p>
            <h1 className="mt-1 font-display text-xl text-cocoa">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-taupe">{admin.email}</span>
            <button type="button" onClick={handleLogout} className={BTN_SECONDARY}>
              Log Out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap gap-2 border-b border-blush pb-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                tab === t.id
                  ? "bg-gradient-to-r from-copper to-bronze text-ivory shadow-sm"
                  : "border border-blush text-espresso hover:border-copper"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "sales" ? <SalesTab /> : null}
          {tab === "products" ? <ProductsTab /> : null}
          {tab === "orders" ? <OrdersTab /> : null}
          {tab === "customers" ? <CustomersTab /> : null}
          {tab === "promotions" ? <PromotionsTab /> : null}
          {tab === "delivery" ? <DeliveryTab /> : null}
        </div>
      </div>
    </main>
  );
}

function SalesTab() {
  const [overview, setOverview] = useState<SalesOverview | null>(null);

  useEffect(() => {
    getSalesOverview().then(setOverview);
  }, []);

  if (!overview) return <p className="text-sm text-taupe">Loading…</p>;

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Sales" value={formatCents(overview.totalSalesCents)} />
        <StatCard label="Orders" value={String(overview.orderCount)} />
        <StatCard label="Average Order Value" value={formatCents(overview.averageOrderValueCents)} />
        <StatCard label="Pending Orders" value={String(overview.pendingOrderCount)} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-blush bg-cream p-6">
          <p className="font-display text-lg text-cocoa">Best-Selling Products</p>
          {overview.bestSellingProducts.length === 0 ? (
            <p className="mt-3 text-xs text-taupe">No paid orders yet.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {overview.bestSellingProducts.map((p) => (
                <li key={p.slug} className="flex justify-between text-espresso/85">
                  <span>{p.name}</span>
                  <span className="text-taupe">{p.unitsSold} sold</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl border border-blush bg-cream p-6">
          <p className="font-display text-lg text-cocoa">Low Stock</p>
          {overview.lowStockProducts.length === 0 ? (
            <p className="mt-3 text-xs text-taupe">No products are low on stock.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {overview.lowStockProducts.map((p) => (
                <li key={p.slug} className="flex justify-between text-espresso/85">
                  <span>{p.name}</span>
                  <span className="text-copper">{p.stockQuantity} left</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-blush bg-cream p-5">
      <p className="text-xs text-taupe">{label}</p>
      <p className="mt-1 font-display text-xl text-cocoa">{value}</p>
    </div>
  );
}

const emptyProductForm = {
  slug: "",
  name: "",
  category: "",
  priceDollars: "",
  compareAtDollars: "",
  stockQuantity: "",
  isPublished: true,
};

function ProductsTab() {
  const [products, setProducts] = useState<AdminProductRow[] | null>(null);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState(emptyProductForm);
  const [newImageUrl, setNewImageUrl] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    listProductsAdmin().then(setProducts);
  }

  useEffect(refresh, []);

  function startNew() {
    setForm(emptyProductForm);
    setEditingId("new");
    setError(null);
  }

  function startEdit(product: AdminProductRow) {
    setForm({
      slug: product.slug,
      name: product.name,
      category: product.category ?? "",
      priceDollars: (product.priceCents / 100).toString(),
      compareAtDollars: product.compareAtPriceCents ? (product.compareAtPriceCents / 100).toString() : "",
      stockQuantity: String(product.stockQuantity),
      isPublished: product.isPublished,
    });
    setEditingId(product.id);
    setError(null);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const payload = {
      slug: form.slug,
      name: form.name,
      category: form.category || undefined,
      priceCents: Math.round(parseFloat(form.priceDollars || "0") * 100),
      compareAtPriceCents: form.compareAtDollars ? Math.round(parseFloat(form.compareAtDollars) * 100) : null,
      stockQuantity: parseInt(form.stockQuantity || "0", 10),
      isPublished: form.isPublished,
    };
    try {
      if (editingId === "new") {
        await createProduct({ data: payload });
      } else if (typeof editingId === "number") {
        await updateProduct({ data: { ...payload, id: editingId } });
      }
      setEditingId(null);
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this product.");
    }
  }

  async function handleTogglePublished(product: AdminProductRow) {
    await setProductPublished({ data: { id: product.id, isPublished: !product.isPublished } });
    refresh();
  }

  async function handleAddImage(productId: number) {
    const url = newImageUrl[productId]?.trim();
    if (!url) return;
    await addProductImage({ data: { productId, url } });
    setNewImageUrl({ ...newImageUrl, [productId]: "" });
    refresh();
  }

  async function handleRemoveImage(productId: number, url: string) {
    await removeProductImage({ data: { productId, url } });
    refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-display text-lg text-cocoa">Products</p>
        {editingId === null ? (
          <button type="button" onClick={startNew} className={BTN_SECONDARY}>
            Add Product
          </button>
        ) : null}
      </div>

      <p className="mt-2 text-xs text-taupe">
        New products created here appear in the Shop grid immediately with the details set below. A bespoke product
        detail page (description, ingredients, benefits) still needs to be hand-written and verified by the team
        before it can go live at its own URL — this keeps us from ever displaying invented product information.
      </p>

      {editingId !== null ? (
        <form onSubmit={handleSubmit} className="mt-4 rounded-2xl border border-blush bg-cream p-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="Slug (e.g. new-serum)"
              className={INPUT_CLASS}
            />
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Product name"
              className={INPUT_CLASS}
            />
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Category"
              className={INPUT_CLASS}
            />
            <input
              value={form.stockQuantity}
              onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
              placeholder="Stock quantity"
              inputMode="numeric"
              className={INPUT_CLASS}
            />
            <input
              value={form.priceDollars}
              onChange={(e) => setForm({ ...form, priceDollars: e.target.value })}
              placeholder="Price (SGD)"
              inputMode="decimal"
              className={INPUT_CLASS}
            />
            <input
              value={form.compareAtDollars}
              onChange={(e) => setForm({ ...form, compareAtDollars: e.target.value })}
              placeholder="Compare-at price (SGD, optional)"
              inputMode="decimal"
              className={INPUT_CLASS}
            />
          </div>
          <label className="mt-3 flex items-center gap-2 text-xs text-espresso/85">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
            />
            Published (visible in the shop)
          </label>
          {error ? <p className="mt-3 text-xs text-copper">{error}</p> : null}
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => setEditingId(null)} className={BTN_SECONDARY}>
              Cancel
            </button>
            <button type="submit" className={BTN_PRIMARY}>
              Save Product
            </button>
          </div>
        </form>
      ) : null}

      <div className="mt-4 space-y-3">
        {products === null ? (
          <p className="text-sm text-taupe">Loading products…</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="rounded-2xl border border-blush bg-cream p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-cocoa">
                    {product.name}{" "}
                    <span
                      className={`ml-2 rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${
                        product.isPublished ? "bg-copper/15 text-copper" : "bg-taupe/15 text-taupe"
                      }`}
                    >
                      {product.isPublished ? "Published" : "Unpublished"}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-espresso/85">
                    {product.slug} &middot; {product.category ?? "Uncategorized"} &middot;{" "}
                    {formatCents(product.priceCents)}
                    {product.compareAtPriceCents ? (
                      <span className="ml-1 text-taupe line-through">{formatCents(product.compareAtPriceCents)}</span>
                    ) : null}
                  </p>
                  <p className="text-xs text-taupe">Stock: {product.stockQuantity}</p>
                </div>
                <div className="flex flex-col items-end gap-2 text-xs">
                  <button type="button" onClick={() => startEdit(product)} className="text-copper">
                    Edit
                  </button>
                  <button type="button" onClick={() => handleTogglePublished(product)} className="text-espresso/70">
                    {product.isPublished ? "Unpublish" : "Publish"}
                  </button>
                </div>
              </div>

              <div className="mt-3 border-t border-blush/60 pt-3">
                <p className="text-xs font-medium text-taupe">Images</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.images.map((url) => (
                    <span
                      key={url}
                      className="flex items-center gap-2 rounded-full border border-blush bg-ivory px-3 py-1 text-xs text-espresso"
                    >
                      {url}
                      <button type="button" onClick={() => handleRemoveImage(product.id, url)} className="text-copper">
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    value={newImageUrl[product.id] ?? ""}
                    onChange={(e) => setNewImageUrl({ ...newImageUrl, [product.id]: e.target.value })}
                    placeholder="Image URL or /assets/... path"
                    className={`${INPUT_CLASS} flex-1`}
                  />
                  <button type="button" onClick={() => handleAddImage(product.id)} className={BTN_SECONDARY}>
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const ORDER_STATUSES = ["processing", "dispatched", "ready_for_collection", "completed", "cancelled"] as const;

function OrdersTab() {
  const [orders, setOrders] = useState<AdminOrderRow[] | null>(null);
  const [search, setSearch] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [fulfillmentStatus, setFulfillmentStatus] = useState("");
  const [fulfillmentMethod, setFulfillmentMethod] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [trackingCarrier, setTrackingCarrier] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [statusDraft, setStatusDraft] = useState<(typeof ORDER_STATUSES)[number]>("processing");
  const [actionError, setActionError] = useState<string | null>(null);

  function refresh() {
    listOrdersAdmin({
      data: {
        search: search || undefined,
        paymentStatus: paymentStatus || undefined,
        fulfillmentStatus: fulfillmentStatus || undefined,
        fulfillmentMethod: fulfillmentMethod || undefined,
      },
    }).then(setOrders);
  }

  useEffect(refresh, [search, paymentStatus, fulfillmentStatus, fulfillmentMethod]);

  function startExpand(order: AdminOrderRow) {
    setExpanded(order.id);
    setStatusDraft(order.fulfillmentStatus as (typeof ORDER_STATUSES)[number]);
    setTrackingCarrier("");
    setTrackingNumber("");
    setActionError(null);
  }

  async function handleUpdateStatus(orderId: number) {
    setActionError(null);
    try {
      await updateOrderFulfillment({
        data: {
          orderId,
          fulfillmentStatus: statusDraft,
          trackingCarrier: trackingCarrier || undefined,
          trackingNumber: trackingNumber || undefined,
        },
      });
      setExpanded(null);
      refresh();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Could not update this order.");
    }
  }

  async function handleRefund(orderId: number) {
    setActionError(null);
    try {
      await refundOrder({ data: { orderId } });
      refresh();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Could not process this refund.");
    }
  }

  async function handleExport() {
    const { csv } = await exportOrdersCsv();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-lg text-cocoa">Orders</p>
        <button type="button" onClick={handleExport} className={BTN_SECONDARY}>
          Export CSV
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search order #, name or email"
          className={`${INPUT_CLASS} flex-1`}
        />
        <select value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)} className={INPUT_CLASS}>
          <option value="">All payment statuses</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
        <select
          value={fulfillmentStatus}
          onChange={(e) => setFulfillmentStatus(e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">All fulfillment statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, " ")}
            </option>
          ))}
        </select>
        <select
          value={fulfillmentMethod}
          onChange={(e) => setFulfillmentMethod(e.target.value)}
          className={INPUT_CLASS}
        >
          <option value="">Delivery &amp; self-collection</option>
          <option value="delivery">Delivery only</option>
          <option value="self_collection">Self-collection only</option>
        </select>
      </div>

      {actionError ? <p className="mt-3 text-xs text-copper">{actionError}</p> : null}

      <div className="mt-4 space-y-3">
        {orders === null ? (
          <p className="text-sm text-taupe">Loading orders…</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-taupe">No orders match these filters.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-blush bg-cream p-5">
              <button
                type="button"
                onClick={() => (expanded === order.id ? setExpanded(null) : startExpand(order))}
                className="flex w-full items-center justify-between text-left"
              >
                <div>
                  <p className="font-medium text-cocoa">{order.orderNumber}</p>
                  <p className="text-xs text-taupe">
                    {order.customerName} &middot; {order.customerEmail} &middot;{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-espresso">{formatCents(order.totalCents)}</p>
                  <p className="text-xs text-taupe capitalize">
                    {order.paymentStatus} &middot; {order.fulfillmentStatus.replace(/_/g, " ")} &middot;{" "}
                    {order.fulfillmentMethod.replace(/_/g, " ")}
                  </p>
                </div>
              </button>

              {expanded === order.id ? (
                <div className="mt-4 space-y-3 border-t border-blush/60 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={statusDraft}
                      onChange={(e) => setStatusDraft(e.target.value as (typeof ORDER_STATUSES)[number])}
                      className={INPUT_CLASS}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                    <input
                      value={trackingCarrier}
                      onChange={(e) => setTrackingCarrier(e.target.value)}
                      placeholder="Tracking carrier"
                      className={INPUT_CLASS}
                    />
                    <input
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="Tracking number"
                      className={INPUT_CLASS}
                    />
                    <button type="button" onClick={() => handleUpdateStatus(order.id)} className={BTN_PRIMARY}>
                      Update
                    </button>
                    {order.paymentStatus === "paid" ? (
                      <button type="button" onClick={() => handleRefund(order.id)} className={BTN_SECONDARY}>
                        Refund
                      </button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function CustomersTab() {
  const [customers, setCustomers] = useState<AdminCustomerRow[] | null>(null);
  const [detail, setDetail] = useState<{
    customer: AdminCustomerRow;
    orders: AdminCustomerOrderSummary[];
  } | null>(null);

  useEffect(() => {
    listCustomersAdmin().then(setCustomers);
  }, []);

  async function viewDetail(customerId: number) {
    const res = await getCustomerDetailAdmin({ data: { customerId } });
    setDetail({ customer: res.customer as unknown as AdminCustomerRow, orders: res.orders });
  }

  if (detail) {
    return (
      <div>
        <button type="button" onClick={() => setDetail(null)} className="text-xs text-copper">
          &larr; Back to customers
        </button>
        <div className="mt-4 rounded-2xl border border-blush bg-cream p-6">
          <p className="font-display text-lg text-cocoa">
            {detail.customer.firstName} {detail.customer.lastName}
          </p>
          <p className="mt-1 text-sm text-espresso/85">
            {detail.customer.email} &middot; {detail.customer.phone}
          </p>
          <p className="mt-4 text-xs font-medium text-taupe">Order History</p>
          {detail.orders.length === 0 ? (
            <p className="mt-2 text-xs text-taupe">No orders yet.</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {detail.orders.map((o) => (
                <li key={o.orderNumber} className="flex justify-between text-espresso/85">
                  <span>{o.orderNumber}</span>
                  <span>{formatCents(o.totalCents)}</span>
                  <span className="text-xs text-taupe capitalize">{o.paymentStatus}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="font-display text-lg text-cocoa">Customers</p>
      <div className="mt-4 space-y-3">
        {customers === null ? (
          <p className="text-sm text-taupe">Loading customers…</p>
        ) : customers.length === 0 ? (
          <p className="text-sm text-taupe">No registered customers yet.</p>
        ) : (
          customers.map((customer) => (
            <button
              key={customer.id}
              type="button"
              onClick={() => viewDetail(customer.id)}
              className="flex w-full items-center justify-between rounded-2xl border border-blush bg-cream p-5 text-left"
            >
              <div>
                <p className="font-medium text-cocoa">
                  {customer.firstName} {customer.lastName}
                </p>
                <p className="text-xs text-taupe">
                  {customer.email} &middot; {customer.phone}
                </p>
              </div>
              <div className="text-right text-xs text-taupe">
                <p>{customer.orderCount} orders</p>
                <p>{formatCents(customer.lifetimeSpendCents)} lifetime</p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

const emptyDiscountForm = {
  code: "",
  type: "percentage" as "percentage" | "fixed",
  amount: "",
  minSpendDollars: "",
  freeDelivery: false,
  expiresAt: "",
  usageLimit: "",
  isActive: true,
};

function PromotionsTab() {
  const [codes, setCodes] = useState<AdminDiscountRow[] | null>(null);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState(emptyDiscountForm);
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    listDiscountCodesAdmin().then(setCodes);
  }

  useEffect(refresh, []);

  function startNew() {
    setForm(emptyDiscountForm);
    setEditingId("new");
    setError(null);
  }

  function startEdit(code: AdminDiscountRow) {
    setForm({
      code: code.code,
      type: code.type,
      amount: String(code.amount),
      minSpendDollars: (code.minSpendCents / 100).toString(),
      freeDelivery: code.freeDelivery,
      expiresAt: code.expiresAt ?? "",
      usageLimit: code.usageLimit ? String(code.usageLimit) : "",
      isActive: code.isActive,
    });
    setEditingId(code.id);
    setError(null);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const payload = {
      code: form.code,
      type: form.type,
      amount: parseInt(form.amount || "0", 10),
      minSpendCents: Math.round(parseFloat(form.minSpendDollars || "0") * 100),
      freeDelivery: form.freeDelivery,
      expiresAt: form.expiresAt || null,
      usageLimit: form.usageLimit ? parseInt(form.usageLimit, 10) : null,
      isActive: form.isActive,
    };
    try {
      if (editingId === "new") {
        await createDiscountCode({ data: payload });
      } else if (typeof editingId === "number") {
        await updateDiscountCode({ data: { ...payload, id: editingId } });
      }
      setEditingId(null);
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this discount code.");
    }
  }

  async function handleDelete(id: number) {
    await deleteDiscountCode({ data: { id } });
    refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-display text-lg text-cocoa">Discount Codes</p>
        {editingId === null ? (
          <button type="button" onClick={startNew} className={BTN_SECONDARY}>
            Add Code
          </button>
        ) : null}
      </div>

      {editingId !== null ? (
        <form onSubmit={handleSubmit} className="mt-4 rounded-2xl border border-blush bg-cream p-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              placeholder="Code (e.g. WELCOME10)"
              className={INPUT_CLASS}
            />
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as "percentage" | "fixed" })}
              className={INPUT_CLASS}
            >
              <option value="percentage">Percentage off</option>
              <option value="fixed">Fixed amount off</option>
            </select>
            <input
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder={form.type === "percentage" ? "Percentage (1-100)" : "Amount off (SGD, as whole/decimal)"}
              inputMode="decimal"
              className={INPUT_CLASS}
            />
            <input
              value={form.minSpendDollars}
              onChange={(e) => setForm({ ...form, minSpendDollars: e.target.value })}
              placeholder="Minimum spend (SGD)"
              inputMode="decimal"
              className={INPUT_CLASS}
            />
            <input
              value={form.expiresAt}
              onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
              placeholder="Expires at (YYYY-MM-DD, optional)"
              className={INPUT_CLASS}
            />
            <input
              value={form.usageLimit}
              onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
              placeholder="Usage limit (optional)"
              inputMode="numeric"
              className={INPUT_CLASS}
            />
          </div>
          <div className="mt-3 flex gap-4 text-xs text-espresso/85">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.freeDelivery}
                onChange={(e) => setForm({ ...form, freeDelivery: e.target.checked })}
              />
              Free delivery
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Active
            </label>
          </div>
          {error ? <p className="mt-3 text-xs text-copper">{error}</p> : null}
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => setEditingId(null)} className={BTN_SECONDARY}>
              Cancel
            </button>
            <button type="submit" className={BTN_PRIMARY}>
              Save Code
            </button>
          </div>
        </form>
      ) : null}

      <div className="mt-4 space-y-3">
        {codes === null ? (
          <p className="text-sm text-taupe">Loading discount codes…</p>
        ) : codes.length === 0 ? (
          <p className="text-sm text-taupe">No discount codes yet.</p>
        ) : (
          codes.map((code) => (
            <div key={code.id} className="flex items-center justify-between rounded-2xl border border-blush bg-cream p-5">
              <div>
                <p className="font-medium text-cocoa">
                  {code.code}{" "}
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${
                      code.isActive ? "bg-copper/15 text-copper" : "bg-taupe/15 text-taupe"
                    }`}
                  >
                    {code.isActive ? "Active" : "Inactive"}
                  </span>
                </p>
                <p className="mt-1 text-xs text-taupe">
                  {code.type === "percentage" ? `${code.amount}% off` : `${formatCents(code.amount)} off`} &middot; Used{" "}
                  {code.timesUsed}
                  {code.usageLimit ? ` / ${code.usageLimit}` : ""} times
                </p>
              </div>
              <div className="flex gap-3 text-xs">
                <button type="button" onClick={() => startEdit(code)} className="text-copper">
                  Edit
                </button>
                <button type="button" onClick={() => handleDelete(code.id)} className="text-espresso/70">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function DeliveryTab() {
  const [deliveryEnabled, setDeliveryEnabled] = useState(false);
  const [deliveryFeeDollars, setDeliveryFeeDollars] = useState("0");
  const [freeThresholdDollars, setFreeThresholdDollars] = useState("");
  const [selfCollectionEnabled, setSelfCollectionEnabled] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    getDeliverySettingsAdmin().then((settings) => {
      setDeliveryEnabled(settings.deliveryEnabled);
      setDeliveryFeeDollars((settings.deliveryFeeCents / 100).toString());
      setFreeThresholdDollars(
        settings.freeDeliveryThresholdCents != null ? (settings.freeDeliveryThresholdCents / 100).toString() : "",
      );
      setSelfCollectionEnabled(settings.selfCollectionEnabled);
    });
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    await updateDeliverySettings({
      data: {
        deliveryEnabled,
        deliveryFeeCents: Math.round(parseFloat(deliveryFeeDollars || "0") * 100),
        freeDeliveryThresholdCents: freeThresholdDollars ? Math.round(parseFloat(freeThresholdDollars) * 100) : null,
        selfCollectionEnabled,
      },
    });
    setMessage("Delivery settings updated.");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl rounded-2xl border border-blush bg-cream p-6">
      <p className="font-display text-lg text-cocoa">Delivery Settings</p>
      <div className="mt-4 space-y-4">
        <label className="flex items-center gap-2 text-sm text-espresso/85">
          <input type="checkbox" checked={deliveryEnabled} onChange={(e) => setDeliveryEnabled(e.target.checked)} />
          Singapore delivery enabled
        </label>
        <div>
          <label className="mb-1 block text-xs text-taupe">Delivery fee (SGD)</label>
          <input
            value={deliveryFeeDollars}
            onChange={(e) => setDeliveryFeeDollars(e.target.value)}
            inputMode="decimal"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-taupe">Free delivery threshold (SGD, leave blank to disable)</label>
          <input
            value={freeThresholdDollars}
            onChange={(e) => setFreeThresholdDollars(e.target.value)}
            inputMode="decimal"
            className={INPUT_CLASS}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-espresso/85">
          <input
            type="checkbox"
            checked={selfCollectionEnabled}
            onChange={(e) => setSelfCollectionEnabled(e.target.checked)}
          />
          Self-collection enabled (Somerset &amp; Ang Mo Kio)
        </label>
      </div>
      {message ? <p className="mt-4 text-xs text-espresso/70">{message}</p> : null}
      <button type="submit" className={`${BTN_PRIMARY} mt-5`}>
        Save Settings
      </button>
    </form>
  );
}
