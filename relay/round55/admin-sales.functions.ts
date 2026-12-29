import { createServerFn } from "@tanstack/react-start";

import { bindings } from "../bindings.server";
import { getCurrentAdmin } from "../auth.server";

async function requireAdmin(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error("Please log in to the admin dashboard to continue.");
}

export interface BestSellingProduct {
  name: string;
  slug: string;
  unitsSold: number;
}

export interface LowStockProduct {
  name: string;
  slug: string;
  stockQuantity: number;
}

export interface SalesOverview {
  totalSalesCents: number;
  orderCount: number;
  averageOrderValueCents: number;
  pendingOrderCount: number;
  bestSellingProducts: BestSellingProduct[];
  lowStockProducts: LowStockProduct[];
}

const LOW_STOCK_THRESHOLD = 5;

export const getSalesOverview = createServerFn({ method: "GET" }).handler(async (): Promise<SalesOverview> => {
  await requireAdmin();
  const { DB } = bindings();
  if (!DB) {
    return {
      totalSalesCents: 0,
      orderCount: 0,
      averageOrderValueCents: 0,
      pendingOrderCount: 0,
      bestSellingProducts: [],
      lowStockProducts: [],
    };
  }

  const totals = await DB.prepare(
    `SELECT COALESCE(SUM(total_cents), 0) as totalSalesCents, COUNT(*) as orderCount
     FROM orders WHERE payment_status = 'paid'`,
  ).first<{ totalSalesCents: number; orderCount: number }>();

  const pending = await DB.prepare(
    `SELECT COUNT(*) as count FROM orders WHERE payment_status = 'pending'`,
  ).first<{ count: number }>();

  const { results: bestSelling } = await DB.prepare(
    `SELECT p.name as name, p.slug as slug, SUM(oi.quantity) as unitsSold
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     JOIN products p ON p.id = oi.product_id
     WHERE o.payment_status = 'paid'
     GROUP BY oi.product_id
     ORDER BY unitsSold DESC
     LIMIT 5`,
  ).all<BestSellingProduct>();

  const { results: lowStock } = await DB.prepare(
    `SELECT name, slug, stock_quantity as stockQuantity FROM products
     WHERE is_published = 1 AND stock_quantity <= ?1
     ORDER BY stock_quantity ASC`,
  )
    .bind(LOW_STOCK_THRESHOLD)
    .all<LowStockProduct>();

  const orderCount = totals?.orderCount ?? 0;
  const totalSalesCents = totals?.totalSalesCents ?? 0;

  return {
    totalSalesCents,
    orderCount,
    averageOrderValueCents: orderCount > 0 ? Math.round(totalSalesCents / orderCount) : 0,
    pendingOrderCount: pending?.count ?? 0,
    bestSellingProducts: bestSelling,
    lowStockProducts: lowStock,
  };
});
