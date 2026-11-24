# KROMA — Full-Stack Fashion E-Commerce Website

An avant-garde, responsive Indian fashion e-commerce digital flagship built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, and **Supabase**, featuring a genuine **Cash On Delivery (COD) Only** checkout, live order tracking, customer accounts, and an executive admin dashboard.

Inspired by **kwabey.com** and luxury architectural fashion ateliers.

---

## 1. Key Features & Highlights

- **Aesthetic & Brand Identity**:
  - Obsidian Black (`#08090B`), Deep Charcoal (`#141519`), Metallic Silver (`#BFC3C9`), and Luxury White (`#F4F3EF`).
  - Typography: **Cinzel** (Haute display headlines), **Plus Jakarta Sans** (clean body text), and **JetBrains Mono** (technical specifications & prices).
  - Glassmorphism overlays (`luxury-glass`), subtle grain texture, and animated brand marquees.

- **Indian E-Commerce Mechanics**:
  - Currency: Indian Rupee (**₹ INR**).
  - Standard Indian size matrix: **XS, S, M, L, XL, XXL**.
  - **Indian Postal PIN Code Checker**: Validates delivery and estimates arrival dates across all 19,000+ Indian PIN codes.
  - **100% Cash On Delivery (COD) ONLY**: Zero third-party online payment gateways (No Razorpay, No Stripe, No PayPal). Full server-side order calculation, inventory decrement, and unique order ID generation (`KROMA-COD-XXXXXX`).

- **Complete Route Architecture (All Pages Connected)**:
  - `/` — Flagship Homepage (Hero, Shop Men, Shop Women, Shop by Category, Trending Products, Brand Story, Verified Reviews, Instagram Gallery, VIP Newsletter, Footer).
  - `/collections/men` — Men's Streetwear Collection (4-col desktop, 3-col tablet, 2-col mobile, filters for price, size, category, discount, and sorting).
  - `/collections/women` — Women's Atelier Collection (Corset blazers, fluid palazzos, deconstructed merino knits).
  - `/collections/new-arrivals` — New Arrivals // 2026.
  - `/collections/best-sellers` — Permanent Archive Icons.
  - `/products/[slug]` — Product Details (Image gallery, angle switcher, size & color validator, quantity stepper, PIN code delivery checker, fabric specifications, customer reviews, companion pieces, Add to Bag & Buy Now).
  - `/search` — Live Catalog Search with real-time keyword filtering.
  - `/cart` — Shopping Bag with automatic subtotal, coupon redemption (`KROMA10`, `FIRST15`, `FESTIVE20`), free shipping progress bar, and empty bag state.
  - `/checkout` — Cash on Delivery checkout with customer info, Indian address fields, 10-digit mobile validation, order summary, and order confirmation.
  - `/wishlist` — Private client wishlist.
  - `/track-order` — Live Order Tracking milestone tracker by Order ID or Mobile Number.
  - `/account/login` — Customer and Admin Authentication.
  - `/account/register` — Customer Registration with mobile and address.
  - `/account` — Customer Dashboard (Orders, addresses, return requests, profile).
  - `/about` — Atelier Manifesto & Brand Philosophy.
  - `/contact` — Client Concierge desk & inquiry dispatcher.
  - `/faq` — Frequently Asked Questions (COD, sizing, returns).
  - `/privacy-policy` & `/terms` — Maison Legal Suite.
  - `/admin` — Full-featured Admin Dashboard with statistics, order status management, product catalog editor, inventory stock adjuster, and analytics.

---

## 2. Technology Stack

- **Frontend**: Next.js (App Router), React 19, TypeScript, Tailwind CSS
- **Backend & Database**: Supabase PostgreSQL, Supabase Auth, Row Level Security (RLS)
- **Deployment**: Vercel (Primary) & Netlify (Alternative) — Single shared codebase
- **Version Control**: Git & GitHub

---

## 3. Local Development Setup (Windows PowerShell)

Open Windows PowerShell in the project directory:

```powershell
# 1. Navigate to project directory
cd "C:\Users\Dinesh K\OneDrive\Desktop\kamalesh"

# 2. Install dependencies
npm install

# 3. Create your local environment file
Copy-Item .env.example .env.local

# 4. Start Next.js development server
npm run dev
```

Open your browser at:
`http://localhost:3000`

---

## 4. Production Build & Verification

To verify that the Next.js production build succeeds with zero errors:

```powershell
npm run build
```

To run the production server locally:

```powershell
npm run start
```

---

## 5. Deployment Guide

### A. Deploy to Vercel (Primary)

1. Push your repository to GitHub:
   ```powershell
   git add .
   git commit -m "feat: complete full-stack KROMA e-commerce with Next.js, Supabase & COD checkout"
   git push origin main
   ```
2. Log into [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository (`kamalesh` / `kroma-ecommerce`).
4. Set the Environment Variables under **Settings** > **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Click **Deploy**. Vercel will build and deploy the application.

### B. Deploy to Netlify (Alternative)

This repository includes a pre-configured `netlify.toml` file utilizing `@netlify/plugin-nextjs`.

1. Log into [Netlify](https://www.netlify.com).
2. Click **Add new site** > **Import an existing project**.
3. Select your GitHub repository.
4. Set the build settings (already defined in `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Add the environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. Click **Deploy site**.

---

## 6. Supabase Database Setup

For complete database schema, migrations, and RLS instructions, refer to:
[DATABASE_SETUP.md](file:///C:/Users/Dinesh%20K/OneDrive/Desktop/kamalesh/docs/DATABASE_SETUP.md).

The migration script is located at:
`supabase/migrations/20261124_init_kroma_schema.sql`

---

## 7. Testing Scenarios

1. **Homepage & Navigation**:
   - Open `/`. Verify Announcement Bar, Navigation menu, Hero banners, Category cards, Customer Testimonials, and Footer.
2. **Collections & Filters**:
   - Visit `/collections/men` and `/collections/women`.
   - Apply price filters, size filters, category pills, and sorting (Price Low to High).
3. **Product Details & Sizing**:
   - Click on any product (e.g. `/products/monolith-heavy-wool-trench`).
   - Try adding to bag without selecting a size. Verify validation prompt appears.
   - Select size `L` and color `Obsidian Black`.
   - Enter Indian PIN code (e.g. `110001` or `400050`) in the PIN checker to test delivery estimates.
4. **Cash on Delivery Checkout**:
   - Add a product to cart and visit `/checkout`.
   - Complete Full Name, 10-digit Mobile number, and Indian address.
   - Verify payment method is **Cash On Delivery (COD) Only**.
   - Click **Confirm Cash on Delivery Order**.
   - Verify Order ID is generated (`KROMA-COD-XXXXXX`), celebration confetti fires, and details are shown.
5. **Live Order Tracking**:
   - Visit `/track-order`.
   - Enter your generated Order ID or click on one of the quick demo order buttons.
   - Verify milestone progress tracker renders correctly.
6. **Admin Dashboard**:
   - Visit `/admin`.
   - Unlock Admin Rights.
   - Update an order's status (e.g., from `Confirmed` to `Shipped` or `Out for Delivery`).
   - Adjust product inventory stock or add a new garment.
