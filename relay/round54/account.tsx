import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { getSessionCustomer, logoutCustomer } from "@/lib/api/auth.functions";
import {
  updateProfile,
  changePassword,
  listMyOrders,
  getMyOrderDetail,
  listAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "@/lib/api/account.functions";
import type { MyOrderSummary, MyOrderDetail, AddressRow } from "@/lib/api/account.functions";
import { formatCents } from "@/lib/money";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [{ title: "My Account | The Beauty Ritual" }],
  }),
  component: AccountPage,
});

type SessionCustomer = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  emailVerified: boolean;
};

type Tab = "overview" | "orders" | "profile" | "addresses" | "membership";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "My Orders" },
  { id: "profile", label: "My Profile" },
  { id: "addresses", label: "Saved Addresses" },
  { id: "membership", label: "Membership & Credits" },
];

function AccountPage() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<SessionCustomer | null | "loading">("loading");
  const [tab, setTab] = useState<Tab>("overview");
  const [orders, setOrders] = useState<MyOrderSummary[] | null>(null);

  useEffect(() => {
    getSessionCustomer()
      .then((result) => {
        if (!result.customer) {
          navigate({ to: "/login", search: { redirect: "/account" } });
          return;
        }
        setCustomer(result.customer);
      })
      .catch(() => navigate({ to: "/login", search: { redirect: "/account" } }));
  }, [navigate]);

  useEffect(() => {
    if (customer && customer !== "loading") {
      listMyOrders().then((res) => setOrders(res.orders));
    }
  }, [customer]);

  async function handleLogout() {
    await logoutCustomer();
    navigate({ to: "/login" });
  }

  if (customer === "loading" || !customer) {
    return (
      <>
        <SiteNav />
        <main className="bg-ivory py-28 text-center md:py-32">
          <p className="text-sm text-taupe">Loading your account…</p>
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteNav />
      <main className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">My Account</p>
          <h1 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
            Welcome back, {customer.firstName}.
          </h1>

          {!customer.emailVerified ? (
            <p className="mt-4 rounded-xl border border-blush bg-cream px-4 py-3 text-xs text-espresso/90">
              Please verify your email address — check your inbox for a verification link.
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-2 border-b border-blush pb-4">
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
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-blush px-4 py-2 text-xs font-medium text-espresso hover:border-copper hover:text-copper"
            >
              Log Out
            </button>
          </div>

          <div className="mt-8">
            {tab === "overview" ? (
              <OverviewTab customer={customer} orders={orders} onViewOrders={() => setTab("orders")} />
            ) : null}
            {tab === "orders" ? <OrdersTab orders={orders} /> : null}
            {tab === "profile" ? <ProfileTab customer={customer} onUpdated={setCustomer} /> : null}
            {tab === "addresses" ? <AddressesTab /> : null}
            {tab === "membership" ? <MembershipTab /> : null}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function OverviewTab({
  customer,
  orders,
  onViewOrders,
}: {
  customer: SessionCustomer;
  orders: MyOrderSummary[] | null;
  onViewOrders: () => void;
}) {
  const recent = orders?.slice(0, 3) ?? [];
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Link to="/shop" className="rounded-2xl border border-blush bg-cream p-6 transition-colors hover:border-copper">
        <p className="font-display text-lg text-cocoa">Shop</p>
        <p className="mt-1 text-xs text-taupe">Browse the full collection.</p>
      </Link>
      <div className="rounded-2xl border border-blush bg-cream p-6">
        <p className="font-display text-lg text-cocoa">My Profile</p>
        <p className="mt-1 text-xs text-taupe">
          {customer.email} &middot; {customer.phone}
        </p>
      </div>

      <div className="rounded-2xl border border-blush bg-cream p-6 md:col-span-2">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg text-cocoa">Recent Orders</p>
          {orders && orders.length > 0 ? (
            <button type="button" onClick={onViewOrders} className="text-xs font-medium text-copper">
              View all
            </button>
          ) : null}
        </div>
        {orders === null ? (
          <p className="mt-3 text-xs text-taupe">Loading…</p>
        ) : recent.length === 0 ? (
          <p className="mt-3 text-xs text-taupe">
            You haven&apos;t placed any orders yet.{" "}
            <Link to="/shop" className="text-copper underline">
              Start shopping
            </Link>
            .
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-blush/60">
            {recent.map((order) => (
              <li key={order.orderNumber} className="flex items-center justify-between py-3 text-sm">
                <span className="text-espresso">{order.orderNumber}</span>
                <span className="text-taupe">{formatCents(order.totalCents)}</span>
                <span className="text-xs text-taupe capitalize">{order.paymentStatus}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function OrdersTab({ orders }: { orders: MyOrderSummary[] | null }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [detail, setDetail] = useState<{ order: MyOrderDetail; items: { productName: string; unitPriceCents: number; quantity: number }[] } | null>(
    null,
  );

  async function toggle(orderNumber: string) {
    if (expanded === orderNumber) {
      setExpanded(null);
      setDetail(null);
      return;
    }
    setExpanded(orderNumber);
    setDetail(null);
    const res = await getMyOrderDetail({ data: { orderNumber } });
    setDetail(res);
  }

  if (orders === null) return <p className="text-sm text-taupe">Loading orders…</p>;
  if (orders.length === 0) {
    return (
      <p className="text-sm text-taupe">
        You haven&apos;t placed any orders yet.{" "}
        <Link to="/shop" className="text-copper underline">
          Start shopping
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <div key={order.orderNumber} className="rounded-2xl border border-blush bg-cream p-5">
          <button type="button" onClick={() => toggle(order.orderNumber)} className="flex w-full items-center justify-between text-left">
            <div>
              <p className="font-medium text-cocoa">{order.orderNumber}</p>
              <p className="text-xs text-taupe">
                {new Date(order.createdAt).toLocaleDateString()} &middot; {order.itemCount} item
                {order.itemCount === 1 ? "" : "s"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-espresso">{formatCents(order.totalCents)}</p>
              <p className="text-xs text-taupe capitalize">
                {order.paymentStatus} &middot; {order.fulfillmentStatus.replace(/_/g, " ")}
              </p>
            </div>
          </button>

          {expanded === order.orderNumber ? (
            <div className="mt-4 border-t border-blush/60 pt-4 text-sm">
              {detail === null ? (
                <p className="text-xs text-taupe">Loading details…</p>
              ) : (
                <>
                  <ul className="space-y-1">
                    {detail.items.map((item, i) => (
                      <li key={i} className="flex justify-between text-espresso/85">
                        <span>
                          {item.productName} &times; {item.quantity}
                        </span>
                        <span>{formatCents(item.unitPriceCents * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 space-y-1 text-xs text-taupe">
                    <p>
                      {detail.order.fulfillmentMethod === "delivery"
                        ? `Delivering to: ${detail.order.deliveryStreetAddress}, ${detail.order.deliveryUnitNumber ?? ""}, Singapore ${detail.order.deliveryPostalCode}`
                        : `Collecting from: The Beauty Ritual ${detail.order.collectionOutlet === "amk" ? "Ang Mo Kio" : "Somerset"}`}
                    </p>
                    {detail.order.trackingNumber ? (
                      <p>
                        Tracking: {detail.order.trackingCarrier} &middot; {detail.order.trackingNumber}
                      </p>
                    ) : null}
                  </div>
                </>
              )}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function ProfileTab({
  customer,
  onUpdated,
}: {
  customer: SessionCustomer;
  onUpdated: (c: SessionCustomer) => void;
}) {
  const [firstName, setFirstName] = useState(customer.firstName);
  const [lastName, setLastName] = useState(customer.lastName);
  const [phone, setPhone] = useState(customer.phone);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  async function handleProfileSubmit(event: FormEvent) {
    event.preventDefault();
    setProfileError(null);
    setProfileMessage(null);
    try {
      await updateProfile({ data: { firstName, lastName, phone } });
      onUpdated({ ...customer, firstName, lastName, phone });
      setProfileMessage("Profile updated.");
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : "Could not update your profile.");
    }
  }

  async function handlePasswordSubmit(event: FormEvent) {
    event.preventDefault();
    setPasswordError(null);
    setPasswordMessage(null);
    try {
      await changePassword({ data: { currentPassword, newPassword, confirmPassword } });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordMessage("Password changed.");
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : "Could not change your password.");
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <form onSubmit={handleProfileSubmit} className="rounded-2xl border border-blush bg-cream p-6">
        <p className="font-display text-lg text-cocoa">Profile Details</p>
        <div className="mt-4 space-y-3">
          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            className="w-full rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
          />
          <input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            className="w-full rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
          />
          <input
            value={customer.email}
            disabled
            className="w-full rounded-lg border border-blush bg-ivory/60 px-3 py-2 text-sm text-taupe"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile number"
            className="w-full rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
          />
        </div>
        {profileError ? <p className="mt-3 text-xs text-copper">{profileError}</p> : null}
        {profileMessage ? <p className="mt-3 text-xs text-espresso/70">{profileMessage}</p> : null}
        <button
          type="submit"
          className="mt-4 rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg"
        >
          Save Changes
        </button>
      </form>

      <form onSubmit={handlePasswordSubmit} className="rounded-2xl border border-blush bg-cream p-6">
        <p className="font-display text-lg text-cocoa">Change Password</p>
        <div className="mt-4 space-y-3">
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current password"
            className="w-full rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className="w-full rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
          />
        </div>
        {passwordError ? <p className="mt-3 text-xs text-copper">{passwordError}</p> : null}
        {passwordMessage ? <p className="mt-3 text-xs text-espresso/70">{passwordMessage}</p> : null}
        <button
          type="submit"
          className="mt-4 rounded-full border border-blush px-6 py-2.5 text-sm font-medium text-espresso hover:border-copper hover:text-copper"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}

const emptyAddressForm = {
  label: "",
  recipientName: "",
  phone: "",
  streetAddress: "",
  unitNumber: "",
  postalCode: "",
  deliveryInstructions: "",
  isDefault: false,
};

function AddressesTab() {
  const [addresses, setAddresses] = useState<AddressRow[] | null>(null);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState(emptyAddressForm);
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    listAddresses().then((res) => setAddresses(res.addresses));
  }

  useEffect(refresh, []);

  function startNew() {
    setForm(emptyAddressForm);
    setEditingId("new");
    setError(null);
  }

  function startEdit(address: AddressRow) {
    setForm({
      label: address.label ?? "",
      recipientName: address.recipientName,
      phone: address.phone,
      streetAddress: address.streetAddress,
      unitNumber: address.unitNumber ?? "",
      postalCode: address.postalCode,
      deliveryInstructions: address.deliveryInstructions ?? "",
      isDefault: address.isDefault,
    });
    setEditingId(address.id);
    setError(null);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    try {
      if (editingId === "new") {
        await addAddress({ data: form });
      } else if (typeof editingId === "number") {
        await updateAddress({ data: { ...form, id: editingId } });
      }
      setEditingId(null);
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save this address.");
    }
  }

  async function handleDelete(id: number) {
    await deleteAddress({ data: { id } });
    refresh();
  }

  async function handleSetDefault(id: number) {
    await setDefaultAddress({ data: { id } });
    refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-display text-lg text-cocoa">Saved Addresses</p>
        {editingId === null ? (
          <button
            type="button"
            onClick={startNew}
            className="rounded-full border border-blush px-4 py-2 text-xs font-medium text-espresso hover:border-copper hover:text-copper"
          >
            Add Address
          </button>
        ) : null}
      </div>

      {editingId !== null ? (
        <form onSubmit={handleSubmit} className="mt-4 rounded-2xl border border-blush bg-cream p-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              placeholder="Label (e.g. Home)"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
            />
            <input
              value={form.recipientName}
              onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
              placeholder="Recipient name"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
            />
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Contact number"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
            />
            <input
              value={form.streetAddress}
              onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
              placeholder="Street address"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso md:col-span-2"
            />
            <input
              value={form.unitNumber}
              onChange={(e) => setForm({ ...form, unitNumber: e.target.value })}
              placeholder="Block & unit number"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
            />
            <input
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              placeholder="Postal code"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso"
            />
            <input
              value={form.deliveryInstructions}
              onChange={(e) => setForm({ ...form, deliveryInstructions: e.target.value })}
              placeholder="Delivery instructions (optional)"
              className="rounded-lg border border-blush bg-ivory px-3 py-2 text-sm text-espresso md:col-span-2"
            />
          </div>
          <label className="mt-3 flex items-center gap-2 text-xs text-espresso/85">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
            />
            Set as default delivery address
          </label>
          {error ? <p className="mt-3 text-xs text-copper">{error}</p> : null}
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-full border border-blush px-6 py-2.5 text-sm font-medium text-espresso"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg"
            >
              Save Address
            </button>
          </div>
        </form>
      ) : null}

      <div className="mt-4 space-y-3">
        {addresses === null ? (
          <p className="text-sm text-taupe">Loading addresses…</p>
        ) : addresses.length === 0 ? (
          <p className="text-sm text-taupe">No saved addresses yet.</p>
        ) : (
          addresses.map((address) => (
            <div key={address.id} className="rounded-2xl border border-blush bg-cream p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-cocoa">
                    {address.label || "Address"} {address.isDefault ? <span className="ml-2 rounded-full bg-copper/15 px-2 py-0.5 text-xs font-semibold tracking-wide text-copper uppercase">Default</span> : null}
                  </p>
                  <p className="mt-1 text-sm text-espresso/85">{address.recipientName} &middot; {address.phone}</p>
                  <p className="text-sm text-espresso/85">
                    {address.streetAddress}
                    {address.unitNumber ? `, ${address.unitNumber}` : ""}, Singapore {address.postalCode}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 text-xs">
                  <button type="button" onClick={() => startEdit(address)} className="text-copper">
                    Edit
                  </button>
                  {!address.isDefault ? (
                    <button type="button" onClick={() => handleSetDefault(address.id)} className="text-espresso/70">
                      Set as default
                    </button>
                  ) : null}
                  <button type="button" onClick={() => handleDelete(address.id)} className="text-espresso/70">
                    Delete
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

function MembershipTab() {
  return (
    <div className="rounded-2xl border border-blush bg-cream p-6">
      <p className="font-display text-lg text-cocoa">Membership & Store Credits</p>
      <p className="mt-3 text-sm text-espresso/85">
        Your membership tier, store credit balance and privileges will appear here once this account is
        connected with The Beauty Ritual&apos;s Fresha membership system. This has not yet been set up, so no
        balance or tier is shown or assumed.
      </p>
      <p className="mt-3 text-xs text-taupe">
        Looking for your membership benefits in the meantime? Visit the{" "}
        <Link to="/membership" className="text-copper underline">
          Membership page
        </Link>
        .
      </p>
    </div>
  );
}
