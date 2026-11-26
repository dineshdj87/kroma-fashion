import { Product, CollectionMeta, Coupon, Campaign, TickerMessage } from './types';

export const BRAND_NAME = "KROMA";
export const BRAND_TAGLINE = "Dress Like You Mean It.";
export const BRAND_PHILOSOPHY = "Look expensive. Spend sensibly. Live dramatically.";

export const BRAND_STORY = {
  manifesto: "KROMA was founded on a simple principle: Look expensive. Spend sensibly. Live dramatically. We engineer 260 to 380 GSM bio-washed Indian combed cotton streetwear drops with dropped shoulders and architectural collars that hold their posture wash after wash.",
  philosophy: BRAND_PHILOSOPHY,
  tagline: BRAND_TAGLINE,
  pillars: [
    {
      title: "Look Expensive",
      body: "Heavyweight 260–380 GSM combed cotton with high-density ribbed collars that refuse to bacon in Indian humidity."
    },
    {
      title: "Spend Sensibly",
      body: "Zero luxury markups. Honest everyday Indian streetwear pricing (₹699–₹1,599) with 100% Cash on Delivery."
    },
    {
      title: "Live Dramatically",
      body: "Oversized architectural drop shoulders, sharp graphics, and main-character energy for everyday wear."
    }
  ]
};

export const TICKER_MESSAGES: TickerMessage[] = [
  { id: 'tm-1', text: '⚡ BLACK FRIDAY SALE IS LIVE! BUY ANY 3 OVERSIZED T-SHIRTS @ ₹999 • USE CODE KROMA10 ⚡', linkUrl: '/collections/men', isActive: true },
  { id: 'tm-2', text: '🔥 YOUR WARDROBE CALLED. IT NEEDS ATTENTION. • 100% CASH ON DELIVERY PAN-INDIA 🔥', linkUrl: '/collections/new-arrivals', isActive: true },
  { id: 'tm-3', text: '✨ GOOD OUTFITS. BETTER PRICES. FREE EXPRESS SHIPPING ON ALL ORDERS ABOVE ₹999 ✨', linkUrl: '/collections/best-sellers', isActive: true },
  { id: 'tm-4', text: '⚡ YOUR NEXT FAVOURITE FIT IS HERE. 14-DAY DOORSTEP EXCHANGES WITH ZERO HASSLE ⚡', linkUrl: '/collections/women', isActive: true },
];

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'camp-1',
    title: 'EXPLORE BOXY FULL SLEEVES',
    subtitle: 'Your everyday fit just got an upgrade.',
    description: 'Dropped shoulders, clean architectural cuffs and 260 GSM combed cotton that hangs just right.',
    ctaText: 'SHOP NOW',
    categorySlug: 'boxy-full-sleeves',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 1,
    isActive: true,
    badge: 'NEW DROP'
  },
  {
    id: 'camp-2',
    title: 'OVERSIZED GRAPHIC TEES',
    subtitle: "WE KNOW YOU DON'T NEED ANOTHER T-SHIRT. BUT HERE WE ARE.",
    description: 'High-density screen prints, anti-pilling bio-wash and heavy ribbed collars that refuse to bacon.',
    ctaText: 'SHOP GRAPHIC TEES',
    categorySlug: 'graphic-tees',
    imageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 2,
    isActive: true,
    badge: 'BEST SELLER'
  },
  {
    id: 'camp-3',
    title: 'STREETWEAR COLLECTION',
    subtitle: 'LOOK GOOD. SPEND LESS. REPEAT.',
    description: 'Unapologetic urban aesthetics designed for Indian weather. Heavy drape with airy breathability.',
    ctaText: 'EXPLORE STREETWEAR',
    categorySlug: 'streetwear',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 3,
    isActive: true,
    badge: 'LIMITED EDITION'
  },
  {
    id: 'camp-4',
    title: 'CASUAL BOX SHIRTS',
    subtitle: "FOR THE BOYS WHO SAY 'ANYTHING IS FINE' BUT REJECT EVERY OUTFIT.",
    description: 'Cuban collars, lightweight textured cotton, and silhouettes that make you look like you planned your outfit.',
    ctaText: 'SHOP SHIRTS',
    categorySlug: 'shirts',
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'camp-5',
    title: 'HOODIES & SWEATSHIRTS',
    subtitle: 'COLD WEATHER IS JUST AN EXCUSE TO BUY ANOTHER HOODIE.',
    description: '380 GSM loopback French terry. Double-layered hood that stays upright without looking ridiculous.',
    ctaText: 'SHOP HOODIES',
    categorySlug: 'hoodies',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 5,
    isActive: true,
    badge: 'WINTER STAPLE'
  },
  {
    id: 'camp-6',
    title: "WOMEN'S TOPS & BABY TEES",
    subtitle: 'YOUR OUTFIT DESERVES ITS OWN APPRECIATION POST.',
    description: 'Ribbed micro-modal baby tees, asymmetric cutouts, and structured crops with serious main-character energy.',
    ctaText: 'SHOP TOPS',
    categorySlug: 'tops',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 6,
    isActive: true,
    badge: 'TRENDING'
  },
  {
    id: 'camp-7',
    title: 'CHILL-FIT CASUAL DRESSES',
    subtitle: 'ONE PIECE. ZERO DRAMA. UNMATCHED AURA.',
    description: 'Effortless jersey midi dresses and boxy shirt dresses you can put on in 30 seconds and look instantly tailored.',
    ctaText: 'SHOP DRESSES',
    categorySlug: 'dresses',
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 7,
    isActive: true,
  },
  {
    id: 'camp-8',
    title: 'CARGO JOGGERS & UTILITY PANTS',
    subtitle: 'PANTS SO COMFORTABLE YOU WILL FORGET JEANS EXIST.',
    description: '6 functional cargo pockets for keys, AirPods, and questionable late-night decisions.',
    ctaText: 'SHOP JOGGERS',
    categorySlug: 'joggers',
    imageUrl: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1920&auto=format&fit=crop',
    sortOrder: 8,
    isActive: true,
  }
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'col-men',
    slug: 'men',
    title: "MEN'S STREETWEAR",
    subtitle: 'BOXY TEES, HEAVYWEIGHT HOODIES & UTILITY CARGOS',
    tagline: 'FOR THE BOYS WHO SAY ANYTHING IS FINE BUT REJECT EVERY OUTFIT.',
    editorialImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop',
    description: 'Heavyweight drops engineered for Indian streets. 240+ GSM cotton, dropped shoulders, relaxed streetwear cuts, and Cash on Delivery pan-India.',
    gender: 'men'
  },
  {
    id: 'col-women',
    slug: 'women',
    title: "WOMEN'S CASUAL & STREET",
    subtitle: 'BABY TEES, OVERSIZED DROPS & EFFORTLESS SILHOUETTES',
    tagline: 'YOUR OUTFIT DESERVES ITS OWN APPRECIATION POST.',
    editorialImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    description: 'Comfortable, stylish, and built for real life. From ribbed cotton baby tees to oversized boyfriend shirts and easy slip dresses.',
    gender: 'women'
  },
  {
    id: 'col-new-arrivals',
    slug: 'new-arrivals',
    title: 'FRESH OUT OF THE BOX',
    subtitle: 'THE NEWEST DROPS BEFORE EVERYONE ELSE GRABS THEM',
    tagline: 'YOUR WARDROBE CALLED. IT NEEDS ATTENTION.',
    editorialImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop',
    description: 'Hot off the screen printing tables. Limited batch releases made from 100% bio-washed Indian cotton.',
  },
  {
    id: 'col-best-sellers',
    slug: 'best-sellers',
    title: 'THE ONES EVERYONE WANTS',
    subtitle: 'CROWD FAVORITES & PERMANENT ARCHIVE ICONS',
    tagline: 'ONE MORE OUTFIT NEVER HURT ANYONE.',
    editorialImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop',
    description: 'The pieces that sell out in 48 hours every single restock. Rated 4.8+ by over 50,000 verified shoppers.',
  }
];

export const VALID_COUPONS: Coupon[] = [
  { code: 'KROMA10', discountPercent: 10, minPurchase: 799, description: '10% off on your entire cart' },
  { code: 'FIRSTFIT', discountPercent: 15, minPurchase: 1199, description: '15% off on your first order above ₹1,199' },
  { code: 'GRAB04', discountPercent: 20, minPurchase: 1999, description: '20% off on mega streetwear combos' },
  { code: 'CODFAST', discountPercent: 5, minPurchase: 0, description: 'Instant 5% discount on Cash On Delivery orders' },
];

export const PRODUCTS: Product[] = [
  // 1. Boxy Full Sleeve Heavyweight Tee - Washed Charcoal
  {
    id: 'kroma-bfs-01',
    slug: 'boxy-full-sleeve-charcoal',
    sku: 'KRM-BFS-CHR-01',
    name: 'Boxy Full Sleeve Heavyweight Tee',
    gender: 'men',
    category: 'Boxy Full Sleeves',
    categorySlug: 'boxy-full-sleeves',
    collection: 'men',
    price: 899,
    compareAtPrice: 1999,
    discountPercent: 55,
    description: "Another T-shirt? Absolutely. Mind your business. Sculpted with exaggerated drop shoulders and wide ribbed cuffs, this 260 GSM combed cotton full sleeve tee holds its boxy silhouette without feeling like a cardboard box.",
    details: [
      '260 GSM super combed 100% Indian cotton',
      'Architectural drop shoulder fit with relaxed boxy chest',
      'Heavy-duty 1.25 inch ribbed neck band that retains shape',
      'Bio-washed and silicon softened for zero shrinkage',
      'Double-needle stitching at hem and cuffs'
    ],
    composition: '100% Super Combed Cotton (260 GSM)',
    fabric: 'Heavyweight Single Jersey Cotton',
    fit: 'Boxy Relaxed Drop-Shoulder',
    fabricCare: ['Machine wash cold with like colors', 'Tumble dry low or line dry in shade', 'Do not iron directly over prints'],
    madeIn: 'Tirupur & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Washed Charcoal', hex: '#2B2B2B' },
      { name: 'Pitch Black', hex: '#111111' },
      { name: 'Vintage Olive', hex: '#4B5320' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 65,
    featured: true,
    rating: 4.9,
    reviewsCount: 142,
  },

  // 2. Cyber Tokyo 280 GSM Oversized Graphic Tee
  {
    id: 'kroma-gt-01',
    slug: 'cyber-tokyo-oversized-graphic-tee',
    sku: 'KRM-GT-TOK-02',
    name: 'Cyber Tokyo 280 GSM Graphic Tee',
    gender: 'men',
    category: 'Graphic T-Shirts',
    categorySlug: 'graphic-tees',
    collection: 'men',
    price: 799,
    compareAtPrice: 1799,
    discountPercent: 56,
    description: "We know you don't need another t-shirt, but here we are. Features an ultra-dense Japanese neo-street graphic printed with water-based discharge inks so your chest doesn't sweat like a greenhouse in Mumbai humidity.",
    details: [
      '280 GSM heavyweight French cotton jersey',
      'Breathable water-based discharge screen print (soft feel)',
      'Oversized street silhouette with extra room in the sleeves',
      'Pre-shrunk fabric to maintain post-wash measurements',
      'Reinforced neck tape for extended longevity'
    ],
    composition: '100% Combed Rich Cotton (280 GSM)',
    fabric: 'Heavyweight French Cotton Jersey',
    fit: 'Oversized Streetwear Fit',
    fabricCare: ['Cold machine wash inside out', 'Do not bleach', 'Warm iron on reverse side'],
    madeIn: 'New Delhi Studio',
    images: [
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Acid Washed Black', hex: '#1C1C1E' },
      { name: 'Raw Off-White', hex: '#F5F5F0' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 88,
    featured: true,
    rating: 4.8,
    reviewsCount: 218,
  },

  // 3. Acid Wash Heavyweight French Terry Hoodie
  {
    id: 'kroma-hd-01',
    slug: 'acid-wash-french-terry-hoodie',
    sku: 'KRM-HD-ACD-03',
    name: 'Acid Wash French Terry Hoodie',
    gender: 'unisex',
    category: 'Hoodies',
    categorySlug: 'hoodies',
    collection: 'men',
    price: 1599,
    compareAtPrice: 3499,
    discountPercent: 54,
    description: "Cold weather is just an excuse to buy another hoodie. Crafted from 380 GSM unbrushed loopback French terry, this hoodie has an actual structured hood that stays upright instead of flopping like a wet towel.",
    details: [
      '380 GSM heavyweight unbrushed loopback cotton',
      'Double-ply hood construction with tonal drawstrings',
      'Spacious kangaroo pocket with bar-tack reinforcement',
      'Heavy 2x2 ribbing at hem and cuffs',
      'Individually enzyme acid-washed for a distinct vintage patina'
    ],
    composition: '100% Cotton Loopback French Terry (380 GSM)',
    fabric: 'Heavy Loopback French Terry',
    fit: 'Relaxed Drop-Shoulder Oversized',
    fabricCare: ['Wash cold inside out', 'Flat dry in shade to retain shape', 'Steam iron if needed'],
    madeIn: 'Ludhiana Ateliers',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Mineral Grey', hex: '#4A4E51' },
      { name: 'Midnight Black', hex: '#121212' },
      { name: 'Oatmeal Heather', hex: '#D7D2C8' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 42,
    featured: true,
    rating: 4.9,
    reviewsCount: 310,
  },

  // 4. Cuban Collar Textured Resort Shirt
  {
    id: 'kroma-sh-01',
    slug: 'cuban-collar-textured-resort-shirt',
    sku: 'KRM-SH-CBN-04',
    name: 'Cuban Collar Textured Resort Shirt',
    gender: 'men',
    category: 'Casual Shirts',
    categorySlug: 'shirts',
    collection: 'men',
    price: 1199,
    compareAtPrice: 2499,
    discountPercent: 52,
    description: "For the boys who say 'anything is fine' but reject every outfit in their closet. Cut with an open camp collar and airy textured waffle weave that looks tailored even when you just rolled out of bed.",
    details: [
      'Textured waffle-weave breathable slub cotton',
      'Retro cuban notched camp collar',
      'Straight hem with subtle side vents for untucked drape',
      'Natural coconut shell buttons',
      'Relaxed chest fit with easy arm movement'
    ],
    composition: '100% Breathable Slub Cotton',
    fabric: 'Textured Slub Waffle Weave',
    fit: 'Relaxed Camp Fit',
    fabricCare: ['Gentle cycle cold wash', 'Hang dry on hanger', 'Light iron or steam'],
    madeIn: 'Jaipur & Delhi',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Earthy Sand', hex: '#D2B48C' },
      { name: 'Sage Green', hex: '#8A9A86' },
      { name: 'Ink Navy', hex: '#1A2433' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 38,
    featured: true,
    rating: 4.7,
    reviewsCount: 89,
  },

  // 5. Women's Asymmetric Ribbed Baby Tee
  {
    id: 'kroma-w-01',
    slug: 'asymmetric-ribbed-baby-tee',
    sku: 'KRM-WT-RIB-05',
    name: 'Asymmetric Ribbed Baby Tee',
    gender: 'women',
    category: 'Tops',
    categorySlug: 'tops',
    collection: 'women',
    price: 649,
    compareAtPrice: 1399,
    discountPercent: 54,
    description: "Your outfit deserves its own appreciation post. Made from ultra-soft micro-ribbed modal with an edgy asymmetric hemline that pairs effortlessly with baggy cargos or high-waisted denim.",
    details: [
      '95% Modal Cotton, 5% Spandex for supportive 4-way stretch',
      'Contoured asymmetric diagonal cropped hem',
      'High crew neckline that stays crisp all day',
      'Ultra-soft touch with zero itchiness or chafing',
      'Breathable, moisture-wicking and shape-retaining'
    ],
    composition: '95% Modal Cotton, 5% Elastane',
    fabric: 'Micro-Ribbed Stretch Modal',
    fit: 'Fitted Body-Hugging Crop',
    fabricCare: ['Machine wash cold in laundry bag', 'Dry flat in shade', 'Low iron if needed'],
    madeIn: 'Bengaluru Studio',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Buttercream White', hex: '#FAF3E0' },
      { name: 'Charcoal Black', hex: '#1E1E1E' },
      { name: 'Dusty Rose', hex: '#C08081' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 75,
    featured: true,
    rating: 4.9,
    reviewsCount: 164,
  },

  // 6. Women's Oversized Boyfriend Graphic Tee
  {
    id: 'kroma-w-02',
    slug: 'oversized-boyfriend-graphic-tee',
    sku: 'KRM-WT-BF-06',
    name: 'Oversized Boyfriend Graphic Tee',
    gender: 'women',
    category: 'Oversized T-Shirts',
    categorySlug: 'oversized-tees',
    collection: 'women',
    price: 799,
    compareAtPrice: 1799,
    discountPercent: 56,
    description: "Stolen from him, but perfected for you. Cut extra wide with generous dropped shoulders and vintage cracked puff typography. Pair with bike shorts or mini skirts and consider yourself styled.",
    details: [
      '240 GSM bio-washed heavy cotton',
      'Cracked vintage puff typography detailing',
      'Loose boyfriend drape that drops past the hips',
      'Ribbed collar and side slits for fluid movement',
      'Pre-shrunk to survive everyday laundry'
    ],
    composition: '100% Bio-Washed Combed Cotton',
    fabric: '240 GSM Premium Jersey',
    fit: 'Exaggerated Boyfriend Oversized',
    fabricCare: ['Wash cold inside out', 'Do not tumble dry', 'Iron inside out'],
    madeIn: 'Tirupur & Delhi',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Washed Charcoal', hex: '#333333' },
      { name: 'Vanilla Cream', hex: '#FDFBF7' },
      { name: 'Forest Green', hex: '#2D4436' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 52,
    featured: true,
    rating: 4.8,
    reviewsCount: 198,
  },

  // 7. Women's Chill-Fit Ribbed Midi Dress
  {
    id: 'kroma-w-03',
    slug: 'chill-fit-ribbed-midi-dress',
    sku: 'KRM-WD-RMD-07',
    name: 'Chill-Fit Ribbed Midi Dress',
    gender: 'women',
    category: 'Dresses',
    categorySlug: 'dresses',
    collection: 'women',
    price: 999,
    compareAtPrice: 2299,
    discountPercent: 57,
    description: "One piece. Zero drama. Unmatched aura. Slip it on in 10 seconds, throw on chunky sneakers, and look put together for the next 10 hours without suffocating yourself in tight fabric.",
    details: [
      'Heavy ribbed stretch cotton that does not sheer out',
      'Side thigh slit for effortless stride and ventilation',
      'Flattering scoop neckline with reinforced binding',
      'Midi length hitting right below the calf',
      'Breathable all-day wear engineered for Indian climate'
    ],
    composition: '95% Combed Cotton, 5% Lycra',
    fabric: 'Heavy Rib Knit',
    fit: 'Body Skimming Midi with Side Slit',
    fabricCare: ['Machine wash gentle cycle', 'Do not wring', 'Line dry in shade'],
    madeIn: 'New Delhi Studio',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Espresso Brown', hex: '#3B2F2F' },
      { name: 'Classic Black', hex: '#111111' },
      { name: 'Olive Drab', hex: '#556B2F' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 34,
    featured: true,
    rating: 4.7,
    reviewsCount: 76,
  },

  // 8. Modular 6-Pocket Street Cargo Joggers
  {
    id: 'kroma-jg-01',
    slug: 'modular-6-pocket-cargo-joggers',
    sku: 'KRM-JG-CRG-08',
    name: 'Modular 6-Pocket Cargo Joggers',
    gender: 'unisex',
    category: 'Joggers',
    categorySlug: 'joggers',
    collection: 'men',
    price: 1399,
    compareAtPrice: 2999,
    discountPercent: 53,
    description: "Pants so comfortable you will forget jeans ever existed. 6 oversized functional pockets designed to hold your phone, keys, wallet, and questionable late-night fast-food cravings without sagging down.",
    details: [
      'Durable stretch-cotton twill with pre-wash enzyme treatment',
      'Elasticated waistband with heavy-duty tubular drawcord',
      'Deep dual cargo accordion bellows pockets with snap flaps',
      'Tapered ankle cuffs with custom toggle cord adjusters',
      'Reinforced crotch gusset prevents seam blowouts'
    ],
    composition: '98% Cotton Twill, 2% Elastane',
    fabric: 'Heavy Stretch Cotton Twill',
    fit: 'Tapered Utility Cargo Fit',
    fabricCare: ['Wash with like dark colors', 'Do not bleach', 'Warm iron if needed'],
    madeIn: 'Surat & Delhi',
    images: [
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Tactical Black', hex: '#1A1A1A' },
      { name: 'Field Olive', hex: '#3D4537' },
      { name: 'Desert Khaki', hex: '#C3B091' }
    ],
    sizes: ['S (28-30)', 'M (32)', 'L (34)', 'XL (36)', 'XXL (38)'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 48,
    featured: true,
    rating: 4.9,
    reviewsCount: 284,
  },

  // 9. Boxy Full Sleeve Heavyweight Tee - Vintage Sage
  {
    id: 'kroma-bfs-02',
    slug: 'boxy-full-sleeve-vintage-sage',
    sku: 'KRM-BFS-SGE-09',
    name: 'Boxy Full Sleeve Tee - Vintage Sage',
    gender: 'men',
    category: 'Boxy Full Sleeves',
    categorySlug: 'boxy-full-sleeves',
    collection: 'men',
    price: 899,
    compareAtPrice: 1999,
    discountPercent: 55,
    description: "Your everyday fit just got an upgrade. Heavy 260 GSM single jersey in a muted earthy sage tone that pairs seamlessly with black cargo pants or washed blue denim.",
    details: [
      '260 GSM super combed 100% Indian cotton',
      'Architectural drop shoulder fit with relaxed boxy chest',
      'Heavy-duty ribbed neck band that retains shape wash after wash',
      'Double-stitched hems for heavy everyday wear'
    ],
    composition: '100% Super Combed Cotton (260 GSM)',
    fabric: 'Heavyweight Single Jersey',
    fit: 'Boxy Relaxed Drop-Shoulder',
    fabricCare: ['Machine wash cold', 'Tumble dry low', 'Iron medium'],
    madeIn: 'Tirupur Studio',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Vintage Sage', hex: '#879F84' },
      { name: 'Pitch Black', hex: '#111111' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 50,
    featured: true,
    rating: 4.8,
    reviewsCount: 112,
  },

  // 10. Heavy Crewneck Streetwear Sweatshirt
  {
    id: 'kroma-sw-01',
    slug: 'heavy-crewneck-streetwear-sweatshirt',
    sku: 'KRM-SW-CRW-10',
    name: 'Heavy Crewneck Streetwear Sweatshirt',
    gender: 'unisex',
    category: 'Sweatshirts',
    categorySlug: 'sweatshirts',
    collection: 'men',
    price: 1399,
    compareAtPrice: 2799,
    discountPercent: 50,
    description: "No hood? No problem. Heavyweight 350 GSM fleece with a clean ribbed crew collar and dropped shoulders. Looks intentionally dressed-up while feeling like loungewear.",
    details: [
      '350 GSM soft-brushed organic cotton fleece',
      'Reinforced V-notch insert at collar for vintage athletic aesthetic',
      'Dense 2x2 elastane rib at collar, cuffs and waist',
      'Anti-static and anti-pilling treatment'
    ],
    composition: '100% Organic Cotton Fleece',
    fabric: 'Heavyweight Brushed Cotton Fleece',
    fit: 'Relaxed Drop-Shoulder',
    fabricCare: ['Wash inside out cold', 'Do not tumble dry', 'Warm iron'],
    madeIn: 'Ludhiana Ateliers',
    images: [
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Heather Grey', hex: '#9E9E9E' },
      { name: 'Washed Black', hex: '#212121' },
      { name: 'Deep Burgundy', hex: '#581845' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 40,
    featured: false,
    rating: 4.8,
    reviewsCount: 95,
  },

  // 11. Women's Square Neck Ribbed Long Sleeve Top
  {
    id: 'kroma-wt-02',
    slug: 'square-neck-ribbed-long-sleeve',
    sku: 'KRM-WT-SQN-11',
    name: 'Square Neck Ribbed Long Sleeve Top',
    gender: 'women',
    category: 'Tops',
    categorySlug: 'tops',
    collection: 'women',
    price: 699,
    compareAtPrice: 1499,
    discountPercent: 53,
    description: "Sharp collarbones, sculpted silhouette, maximum compliments. Flattering wide square neckline in a rich stretchy cotton rib that tucks neatly into wide-leg trousers.",
    details: [
      'Wide architectural square cut neckline',
      'Long slim sleeves hitting cleanly at the wrist',
      'Stretchy 2x2 rib cotton that holds you comfortably',
      'Double-lined chest panel for 100% opacity'
    ],
    composition: '92% Cotton, 8% Spandex',
    fabric: 'Double-Layered Ribbed Cotton',
    fit: 'Slim Fitted Silhouette',
    fabricCare: ['Machine wash cold', 'Lay flat to dry', 'Steam iron'],
    madeIn: 'Bengaluru Studio',
    images: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Espresso', hex: '#362B28' },
      { name: 'Off-White', hex: '#F8F6F0' },
      { name: 'Obsidian Black', hex: '#111111' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 60,
    featured: false,
    rating: 4.9,
    reviewsCount: 138,
  },

  // 12. Acid Black Minimalist Graphic Street Tee
  {
    id: 'kroma-gt-02',
    slug: 'acid-black-minimalist-graphic-tee',
    sku: 'KRM-GT-MNL-12',
    name: 'Acid Black Minimalist Graphic Tee',
    gender: 'men',
    category: 'Graphic T-Shirts',
    categorySlug: 'graphic-tees',
    collection: 'men',
    price: 799,
    compareAtPrice: 1799,
    discountPercent: 56,
    description: "Subtle on the front, dramatic on the back. Heavyweight 260 GSM tee with high-density micro typography on the chest and an architectural poster graphic across the shoulders.",
    details: [
      '260 GSM 100% combed cotton jersey',
      'High-density screen print resistant to cracking and peeling',
      'Relaxed boxy street cut with drop shoulder seams',
      'Pre-shrunk and bio-softened for an immediate worn-in feel'
    ],
    composition: '100% Combed Indian Cotton (260 GSM)',
    fabric: 'Heavy Combed Jersey',
    fit: 'Boxy Drop Shoulder',
    fabricCare: ['Cold machine wash', 'Do not iron on prints', 'Line dry in shade'],
    madeIn: 'Tirupur & Delhi',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Acid Washed Black', hex: '#1F1F1F' },
      { name: 'Muted Concrete', hex: '#8C8C8C' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 70,
    featured: false,
    rating: 4.8,
    reviewsCount: 104,
  }
];

export const CUSTOMER_TESTIMONIALS = [
  {
    id: 'rev-01',
    author: 'Rohan Mehra',
    city: 'Mumbai',
    quote: 'The collar actually stayed stiff after 4 washes. Usually t-shirts turn into bacon rinds in Mumbai humidity. KROMA is legit.',
    rating: 5,
    verified: true
  },
  {
    id: 'rev-02',
    author: 'Ananya Deshmukh',
    city: 'Bengaluru',
    quote: 'Ordered the Boxy Full Sleeve on Cash on Delivery. BlueDart arrived in 3 days, paid cash at the door. The 260 GSM fabric feels genuinely expensive.',
    rating: 5,
    verified: true
  },
  {
    id: 'rev-03',
    author: 'Kabir Singhania',
    city: 'New Delhi',
    quote: 'The hoodie hood actually stays upright and does not sag. 380 GSM loopback cotton is crazy for under ₹1,600. My sister tried to steal it immediately.',
    rating: 5,
    verified: true
  },
  {
    id: 'rev-04',
    author: 'Tanvi Iyer',
    city: 'Hyderabad',
    quote: 'The asymmetric baby tee fits like a glove. 10/10 cut, softest modal fabric. KROMA has officially taken over my college rotation.',
    rating: 5,
    verified: true
  }
];
