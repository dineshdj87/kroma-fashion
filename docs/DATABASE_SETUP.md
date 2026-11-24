# KROMA Fashion E-Commerce — Supabase Database Setup Guide

This document provides complete instructions to set up the central PostgreSQL database, Authentication, Row Level Security (RLS), and Storage on Supabase for the KROMA fashion e-commerce website.

---

## 1. Create a Supabase Project

1. Log into your [Supabase Dashboard](https://app.supabase.com).
2. Click **New Project**.
3. Set your project name to `kroma-ecommerce` and choose a secure database password.
4. Select the region closest to your primary audience (e.g., **South Asia / Mumbai (ap-south-1)** for Indian traffic).
5. Once your project is provisioned, go to **Project Settings** > **API**.
6. Copy:
   - **Project URL** (`https://<project-ref>.supabase.co`)
   - **Project API Keys** -> `anon` (public key)
   - **Project API Keys** -> `service_role` (secret key - keep confidential)

---

## 2. Execute SQL Database Migration

Open the **SQL Editor** tab in the Supabase Dashboard, create a new query, paste the contents of `supabase/migrations/20261124_init_kroma_schema.sql`, and click **Run**.

This script sets up:
1. **14 Relational Tables**:
   - `profiles` — Customer and admin profiles linked to `auth.users`.
   - `categories` — Product categories with slugs and imagery.
   - `products` — Core fashion catalog with pricing, compositions, discount percentages, and specifications.
   - `product_variants` — Sizes (XS–XXL), colorways, SKUs, and variant-level stock.
   - `product_images` — Image galleries with ordering and angles.
   - `inventory` — Warehouse stock tracking with low-stock alerts.
   - `addresses` — Customer shipping addresses across Indian PIN codes.
   - `carts` & `cart_items` — Guest and customer persistent cart data.
   - `orders` — Cash On Delivery (COD) orders with server-side totals and order status.
   - `order_items` — Purchased garments, selected sizes, and unit prices.
   - `coupons` — Promotional codes (`KROMA10`, `FIRST15`, `FESTIVE20`, `CODFAST`).
   - `wishlists` — Private customer wishlists.
   - `reviews` — Verified customer ratings and feedback.

2. **Row Level Security (RLS)**:
   - Public read access for active categories, products, variants, and reviews.
   - Secure customer isolation: patrons can only access their own profile, addresses, and orders.
   - Role-based admin policies for authorized administrators.

3. **High-Performance Database Indexes**:
   - Indexes on category, gender, slug, user_id, order_number, and order_status for instant lookups.

4. **Realistic Seed Data**:
   - Pre-populated categories and promotional coupons.

---

## 3. Storage Bucket Configuration (Optional for Image Uploads)

If you plan to upload new product photos via the Supabase Storage CDN:
1. In the Supabase Dashboard, navigate to **Storage**.
2. Click **New Bucket**.
3. Name the bucket `products` and toggle **Public Bucket** to ON.
4. Add a policy allowing authenticated users or service role to upload files:
   - Target: `products`
   - Allowed operations: `INSERT`, `SELECT`, `UPDATE`

---

## 4. Environment Variables Configuration

Copy `.env.example` to `.env.local` in the project root:

```powershell
Copy-Item .env.example .env.local
```

Fill in your actual project credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Note on Zero-Downtime Fallback**:
> The KROMA website includes an automatic fallback layer. If environment keys are not configured or when testing offline, all features (browsing, filtering, cart, Cash On Delivery checkout, order tracking, admin dashboard) seamlessly operate using high-fidelity local state so your site never crashes during demos or reviews!
