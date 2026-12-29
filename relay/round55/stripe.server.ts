const STRIPE_API_BASE = "https://api.stripe.com/v1";

function flattenParams(params: Record<string, unknown>, prefix = ""): [string, string][] {
  const entries: [string, string][] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const paramKey = prefix ? `${prefix}[${key}]` : key;
    if (typeof value === "object" && !Array.isArray(value)) {
      entries.push(...flattenParams(value as Record<string, unknown>, paramKey));
    } else {
      entries.push([paramKey, String(value)]);
    }
  }
  return entries;
}

export async function stripeRequest<T = Record<string, unknown>>(
  path: string,
  params: Record<string, unknown> = {},
  method: "POST" | "GET" = "POST",
): Promise<T> {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "Payment processing is not yet configured. STRIPE_SECRET_KEY needs to be set before real payments can be accepted.",
    );
  }

  const body = flattenParams(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");

  const url = method === "GET" && body ? `${STRIPE_API_BASE}${path}?${body}` : `${STRIPE_API_BASE}${path}`;

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: method === "POST" ? body : undefined,
  });

  const json = (await response.json()) as T & { error?: { message?: string } };
  if (!response.ok) {
    throw new Error(json.error?.message ?? "Stripe request failed.");
  }
  return json;
}

export interface StripePaymentIntent {
  id: string;
  client_secret: string;
  status: string;
  amount: number;
  currency: string;
}

export function createPaymentIntent(params: {
  amountCents: number;
  orderNumber: string;
  orderId: number;
  receiptEmail?: string;
}) {
  return stripeRequest<StripePaymentIntent>("/payment_intents", {
    amount: params.amountCents,
    currency: "sgd",
    automatic_payment_methods: { enabled: "true" },
    receipt_email: params.receiptEmail,
    metadata: { order_id: params.orderId, order_number: params.orderNumber },
  });
}

export function retrievePaymentIntent(paymentIntentId: string) {
  return stripeRequest<StripePaymentIntent>(`/payment_intents/${paymentIntentId}`, {}, "GET");
}

export interface StripeRefund {
  id: string;
  status: string;
  amount: number;
}

export function createRefund(params: { paymentIntentId: string; amountCents?: number }) {
  return stripeRequest<StripeRefund>("/refunds", {
    payment_intent: params.paymentIntentId,
    amount: params.amountCents,
  });
}

function hexToBytes(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  webhookSecret: string,
  toleranceSeconds = 300,
): Promise<boolean> {
  if (!signatureHeader) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((part) => {
      const [key, value] = part.split("=");
      return [key, value];
    }),
  );
  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (age > toleranceSeconds) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(webhookSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signatureBytes = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signedPayload));
  const expectedHex = Array.from(new Uint8Array(signatureBytes))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  return timingSafeEqual(hexToBytes(expectedHex), hexToBytes(signature));
}
