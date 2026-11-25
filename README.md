# KROMA — COMPLETE FULL-STACK FASHION E-COMMERCE

> **"KROMA – Dress Like You Mean It."**  
> *"Look expensive. Spend sensibly. Live dramatically."*

A production-ready fashion e-commerce web application inspired by the shopping experience and visual structure of **Kwabey.com**, tailored specifically for the Indian Gen Z, streetwear, and young professional audience (ages 18–35).

---

## 1. Brand Identity & Design Architecture

- **Brand Name**: KROMA
- **Market**: India
- **Brand Personality**: Premium, modern, funny, playful, confident, relatable, stylish, slightly sarcastic.
- **Brand Voice**: 100% human-written, conversational copy with Indian Gen Z wit. Strict ban on generic AI cliches (*"Elevate your style"*, *"Discover the perfect blend"*, etc.).
- **Visual Design Synthesis**:
  - **Minimal Premium**: Clean white backgrounds, black typography, structured grids, ample breathing room.
  - **Gen Z Streetwear**: Oversized drop-shoulder silhouettes, 260–380 GSM combed cotton fabrics, bold editorial typography overlaid on fashion campaign photography.
  - **Contemporary Indian Fashion**: Warm cream (`#F7F3ED`), beige (`#E9DFD2`), and sunflower yellow (`#FFD900`) accents; transparent Indian pricing (₹599–₹1,599).
  - **Playful Fashion Brand**: Relatable humor, funny empty states (*"Nothing here. Even your ex moved on faster."*), witty campaign slogans (*"We know you don't need another t-shirt. But here we are."*).

---

## 2. Kwabey-Inspired Fashion-First Homepage

The homepage immediately starts with clothing. **No corporate landing page, no welcome hero section, no generic intro text.**

1. **Promotional Announcement Ticker**: Continuous horizontal marquee on sunflower yellow (`#FFD900`) at the very top. Managed dynamically via the Admin Dashboard.
2. **Compact Navigation**:
   - Left: Menu hamburger icon (opens slide-out fashion directory drawer).
   - Center: Centered KROMA brand wordmark.
   - Right: Offers/deals icon, live search icon, wishlist heart with live badge counter, and shopping bag with live badge counter.
3. **First Full-Size Fashion Campaign**: Large high-resolution photography dominating the first screen, featuring bold editorial typography directly over the image (*"EXPLORE BOXY FULL SLEEVES T-SHIRTS"*, *"Your everyday fit just got an upgrade."*, CTA: *"SHOP NOW"*).
4. **Consecutive Fashion Campaign Sections**: Immediate scroll into consecutive collections without awkward empty gaps (Graphic Tees, Streetwear, Casual Shirts, Hoodies, Women's Baby Tees, Dresses, Cargo Joggers).
5. **Trust Strip**: 4-up signature badges (100% Rich Cotton, 100% Cash On Delivery, 14-Day Doorstep Exchange, BlueDart Express Shipping).
6. **"THE GOOD STUFF" Product Collection**: Interactive category filter tabs (All, Boxy Full Sleeves, Graphic Tees, Hoodies, Shirts, Tops, Joggers) rendering responsive product cards (2 columns on mobile, 4 columns on desktop).
7. **Combo Deal Banner**: Promotional banner (*"BUY ANY 3 OVERSIZED TEES @ ₹999"* with code `GRAB04`).
8. **"THE ONES EVERYONE WANTS" (Best Sellers)**: Data-backed crowd favorites.
9. **"FRESH OUT OF THE BOX" (New Arrivals)**: Recently added drops.
10. **"TRENDING COLLECTIONS"**: Visual image-based category cards.
11. **Witty Promotional Campaigns**: Original humor banners (*"YOUR WARDROBE IS GETTING A LITTLE TOO COMFORTABLE."*, *"ONE MORE OUTFIT NEVER HURT ANYONE."*).
12. **Verified Customer Reviews**: Genuine reviews from Delhi, Mumbai, Bengaluru, and Hyderabad.
13. **Comprehensive Footer**: Customer support, policies, FAQs, newsletter subscription, and social links.

---

## 3. Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS Marquee
- **Backend**: Supabase (PostgreSQL 15, Supabase Auth, Storage, Row Level Security)
- **Primary Hosting**: Vercel
- **Alternative Hosting**: Netlify

---

## 4. Cash On Delivery (COD) Only Checkout

**Strict Client Requirement**: Zero third-party payment gateways (NO Razorpay, NO Stripe, NO PayPal).

- Complete customer information: Full name, email, 10-digit Indian mobile number.
- Detailed delivery address: Flat/House number, Street/Colony, Landmark, City, State dropdown, 6-digit PIN code.
- Server-side price calculation and stock validation (`/api/checkout/cod`).
- Orders saved with `payment_method = 'CASH_ON_DELIVERY'` and `payment_status = 'Payment Pending'`.
- Order confirmation screen with unique order ID (e.g., `KROMA-COD-928140`), delivery estimate, and doorstep cash payment reminders.
- Visual Order Tracking timeline:
  `Order Placed` → `Confirmed` → `Processing & Packed` → `Shipped` → `Out for Delivery` → `Delivered & Cash Collected`.

---

## 5. Comprehensive Admin Dashboard (`/admin`)

- **Overview**: Real-time revenue, order counts, customer count, low-stock warnings.
- **Product Management**: Add, edit, delete products, manage prices, sizes, colors, fabric descriptions, and stock quantities.
- **Homepage Campaign Management**: Add, edit, and reorder full-bleed fashion campaign banners shown on the homepage. Change headings, punchlines, image URLs, badges, and active visibility.
- **Top Ticker Management**: Add, edit, pause, and delete promotional marquee ticker messages.
- **Order & COD Management**: Search orders, filter by status, update order fulfillment status, and update COD collection status (`Payment Pending`, `Collected`, `Collection Failed`).
- **Customer Management**: View customer directory, total orders placed, and lifetime spent.
- **Coupon Management**: Create promotional discount codes with percentage discounts and minimum order thresholds (`KROMA10`, `FIRSTFIT`, `GRAB04`, `CODFAST`).
- **Review Moderation**: Approve or hide customer reviews.

---

## 6. Quick Start & Local Setup

### Prerequisites
- Node.js 18.x or higher
- npm or pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/kroma-fashion-ecommerce.git
cd kroma-fashion-ecommerce

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 7. Supabase Database Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open your Supabase Dashboard → **SQL Editor**.
3. Open `supabase/migrations/20261124_init_kroma_schema.sql` and run the entire script.
4. Copy your project credentials into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
5. *(Note: The application has built-in offline/demo persistence, so all shopping, checkout, and admin features work out of the box even before configuring Supabase!)*

---

## 8. Deployment Instructions

### A. Deploy to Vercel (Recommended Primary)
1. Push your code to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Add the environment variables from `.env.example`.
5. Click **"Deploy"**. Turbopack and Next.js will build and deploy the production bundle automatically.

### B. Deploy to Netlify (Alternative)
The repository includes a ready-to-use `netlify.toml` file with `@netlify/plugin-nextjs`.
1. Sign in to [Netlify](https://netlify.com) and click **"Add new site" → "Import an existing project"**.
2. Connect your GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Configure environment variables in Netlify site settings.
6. Click **"Deploy site"**.

---

## 9. Verification & Testing Checklist

- [x] **Homepage**: Fashion campaign images appear immediately below the navigation without intro text.
- [x] **Responsiveness**: Fluid 2-column layout on mobile, full-browser-width editorial 4-column layout on desktop.
- [x] **Promotional Ticker**: Smooth yellow marquee animation, editable from the admin dashboard.
- [x] **Catalog & Quick View**: Interactive size selector, stock count, color picker, size guide modal, Add to Bag, Buy Now.
- [x] **Cart Drawer**: Free shipping meter (orders ≥ ₹999), coupon application, humorous empty state.
- [x] **Wishlist Drawer**: Save fits, live heart animation, Move to Bag.
- [x] **COD Checkout**: 100% Cash On Delivery, 10-digit mobile and 6-digit PIN code validation, server-side price check.
- [x] **Order Confirmation & Tracking**: Visual timeline tracking by order ID or phone number.
- [x] **Customer Accounts**: Sign in, registration, order history, saved addresses.
- [x] **Admin Dashboard**: Real-time metrics, product CRUD, campaign image editor, ticker message manager, COD collection status updates.
