-- Seeds the product catalog from the site's existing real retail products
-- (previously only in src/lib/products-data.ts as static content). No
-- fictional products. Stock quantities are placeholders (20 units each) since
-- no real inventory count exists yet — correct these in the admin dashboard
-- before go-live. Prices match the existing static prices exactly.
INSERT OR IGNORE INTO products (slug, name, category, price_cents, compare_at_price_cents, stock_quantity, is_published)
VALUES
  ('ultra-trim-plus', 'Ultra Trim+ Water Retention Supplement', 'Supplements', 15800, NULL, 20, 1),
  ('ultra-trim-pro', 'Ultra Trim Pro (Upgraded) Water Retention Supplement', 'Supplements', 9800, NULL, 20, 1),
  ('raimethx-gloss-mask', 'RaimeTHX Hydrating Luxury Rejuvenate Gloss Mask', 'Skincare', 3800, NULL, 20, 1);

INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/ultra-trim-plus-1.webp', 0 FROM products WHERE slug = 'ultra-trim-plus';
INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/ultra-trim-plus-2.webp', 1 FROM products WHERE slug = 'ultra-trim-plus';

INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/ultra-trim-pro-1.webp', 0 FROM products WHERE slug = 'ultra-trim-pro';
INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/ultra-trim-pro-2.webp', 1 FROM products WHERE slug = 'ultra-trim-pro';
INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/ultra-trim-pro-3.webp', 2 FROM products WHERE slug = 'ultra-trim-pro';

INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/raimethx-gloss-mask-1.webp', 0 FROM products WHERE slug = 'raimethx-gloss-mask';
INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/raimethx-gloss-mask-2.webp', 1 FROM products WHERE slug = 'raimethx-gloss-mask';
INSERT OR IGNORE INTO product_images (product_id, url, sort_order)
SELECT id, '/assets/shop/raimethx-gloss-mask-3.webp', 2 FROM products WHERE slug = 'raimethx-gloss-mask';
