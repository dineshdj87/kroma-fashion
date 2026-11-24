import { Product, CollectionMeta, Coupon } from './types';

export const BRAND_NAME = "KROMA";
export const BRAND_SUBTITLE = "HAUTE COUTURE & ARCHITECTURAL STREETWEAR";
export const BRAND_LOCATION = "NEW DELHI • MILAN • TOKYO";

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'col-men',
    slug: 'men',
    title: "MEN'S COLLECTION",
    subtitle: 'MODERN INDIAN STREETWEAR & BESPOKE TAILORING',
    tagline: 'SCULPTURAL DROP-SHOULDERS, OVERSIZED TEES & TECHNICAL CARGOS',
    editorialImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop',
    description: 'Engineered for presence. Double-breasted Melton wool overcoats, razor-sharp geometric blazers, heavyweight loopback French terry, and relaxed modular utility pants.',
    gender: 'men'
  },
  {
    id: 'col-women',
    slug: 'women',
    title: "WOMEN'S COLLECTION",
    subtitle: 'ARCHITECTURAL DRAPERY & AVANT-GARDE SILHOUETTES',
    tagline: 'STRUCTURED CORSET BLAZERS, FLUID PALAZZOS & HIGH-GLOSS SILK',
    editorialImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    description: 'An audacious statement in modern Indian minimalism. Exaggerated lapels, fluid cupro silhouettes, structured waistlines, and cold-treated metallic finishes.',
    gender: 'women'
  },
  {
    id: 'col-new-arrivals',
    slug: 'new-arrivals',
    title: 'NEW ARRIVALS // 2026',
    subtitle: 'SPRING / SUMMER ATELIER CAPSULE',
    tagline: 'RECENTLY UNVEILED EXPERIMENTAL SILHOUETTES',
    editorialImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop',
    description: 'The latest drops straight from the KROMA studio. Strictly limited batches with numbered allocations and bespoke craftsmanship.'
  },
  {
    id: 'col-best-sellers',
    slug: 'best-sellers',
    title: 'ATELIER BEST SELLERS',
    subtitle: 'PERMANENT ARCHIVE ICONS',
    tagline: 'THE MOST COVETED DESIGNS IN MODERN INDIAN FASHION',
    editorialImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop',
    description: 'Signature silhouettes that defined the KROMA aesthetic: oversized French terry hoodies, titanium-welted derbies, and pleat-front architectural trousers.'
  }
];

export const VALID_COUPONS: Coupon[] = [
  { code: 'KROMA10', discountPercent: 10, minPurchase: 999, description: '10% off on all orders above ₹999' },
  { code: 'FIRST15', discountPercent: 15, minPurchase: 1499, description: '15% off on your first order above ₹1,499' },
  { code: 'FESTIVE20', discountPercent: 20, minPurchase: 2999, description: '20% off on festive collections above ₹2,999' },
  { code: 'CODFAST', discountPercent: 5, minPurchase: 0, description: 'Extra 5% off on verified Cash On Delivery orders' },
];

export const PRODUCTS: Product[] = [
  // 1. Men's Monolith Heavy Wool Trench
  {
    id: 'kroma-m-01',
    slug: 'monolith-heavy-wool-trench',
    name: 'Monolith Heavy Melton Wool Trench',
    gender: 'men',
    category: 'Outerwear',
    categorySlug: 'outerwear',
    collection: 'men',
    price: 12999,
    compareAtPrice: 17999,
    discountPercent: 28,
    description: 'Double-breasted architectural trench coat sculpted from 780 GSM bonded virgin Melton wool. Designed with custom brushed surgical titanium buttons and a detachable magnetized throat latch for dramatic posture.',
    details: [
      'Sculptural drop-shoulder silhouette with structured horsehair canvas interlining',
      'Hand-cast surgical steel closures with laser-etched KROMA serial notation',
      'Windproof technical micro-membrane lining engineered for Indian winters & global travel',
      'Interior harness strap system for hands-free shoulder carry',
      'Deep dual storm flap construction with concealed magnetic edge closures'
    ],
    composition: '100% Virgin Melton Wool (Outer), 100% Cupro Bemberg (Lining)',
    fabricCare: ['Dry clean only at specialized leather/wool ateliers', 'Store on broad contoured cedar hanger', 'Do not steam directly on metallic closures'],
    madeIn: 'Milan & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#08090B', imageIndex: 0 },
      { name: 'Cast Steel Grey', hex: '#2B2D33', imageIndex: 1 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 18,
    featured: true,
    rating: 4.9,
    reviewsCount: 38,
    reviews: [
      {
        id: 'rev-01',
        author: 'Arjun Mehta',
        city: 'Mumbai',
        rating: 5,
        date: '12 Nov 2026',
        comment: 'The weight of the 780 GSM wool is monumental. You instantly feel the tailoring precision. Delivery was prompt via COD.',
        verified: true
      },
      {
        id: 'rev-02',
        author: 'Kabir Singhania',
        city: 'New Delhi',
        rating: 5,
        date: '04 Nov 2026',
        comment: 'Kwabey-level ease of ordering combined with haute couture luxury. The titanium buckles are genuine metal, not plastic painted chrome.',
        verified: true
      }
    ]
  },

  // 2. Men's Chroma Asymmetric Tailored Blazer
  {
    id: 'kroma-m-02',
    slug: 'chroma-asymmetric-tailored-blazer',
    name: 'Chroma Asymmetric Geometric Blazer',
    gender: 'men',
    category: 'Tailoring',
    categorySlug: 'tailoring',
    collection: 'men',
    price: 8499,
    compareAtPrice: 11999,
    discountPercent: 29,
    description: 'An avant-garde masterwork in sharp geometric tailoring. Features an exaggerated razor-edge peak lapel transitioning diagonally across the torso into a concealed magnetic hardware fastening.',
    details: [
      'Precision razor-edge lapel with hidden chrome hardware clasp',
      'High-twist British fresco wool with anti-crease memory weave',
      'Raccagni polished gunmetal internal pocket zips',
      'Unstructured floating chest piece with horsehair reinforcement',
      'Asymmetric dual-vent rear paneling'
    ],
    composition: '100% Super 150s Worsted Wool, Mother-of-Pearl interior buttons',
    fabricCare: ['Specialist dry clean only', 'Cool iron with press cloth', 'Do not tumble dry'],
    madeIn: 'New Delhi Atelier',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Pure Obsidian', hex: '#0A0A0C' },
      { name: 'Graphite Shadow', hex: '#1C1D22' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 14,
    featured: true,
    rating: 4.8,
    reviewsCount: 22
  },

  // 3. Men's Heavyweight 700GSM Void Hoodie
  {
    id: 'kroma-m-03',
    slug: 'heavyweight-700gsm-void-hoodie',
    name: 'Heavyweight 700 GSM Void Hoodie',
    gender: 'men',
    category: 'Hoodies',
    categorySlug: 'hoodies',
    collection: 'best-sellers',
    price: 3499,
    compareAtPrice: 4999,
    discountPercent: 30,
    description: 'Custom-developed 700 GSM loopback French terry cotton. Engineered with a double-layered structured hood with zero drawstrings for pure minimalist geometry and seamless chest darts.',
    details: [
      'Overbuilt 700 GSM combed organic cotton with garment-dyed cold wash',
      'Geometric darting across the shoulder seams for ergonomic drop',
      'High-density tonal silicone micro-emboss on nape of neck',
      'Blind-stitched hems with hidden kangaroo pocket welt entries',
      'Preshrunk with carbon-finish softening treatment'
    ],
    composition: '100% GOTS Certified Organic Combed Cotton',
    fabricCare: ['Machine wash cold inside out', 'Flat air dry away from direct sunlight', 'Do not bleach'],
    madeIn: 'Tiruppur & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Pitch Obsidian', hex: '#08090B' },
      { name: 'Smoked Titanium', hex: '#3E4148' },
      { name: 'Bone Chalk', hex: '#D6D4CD' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 42,
    featured: true,
    rating: 5.0,
    reviewsCount: 64,
    reviews: [
      {
        id: 'rev-03',
        author: 'Rohan Verma',
        city: 'Bengaluru',
        rating: 5,
        date: '18 Nov 2026',
        comment: 'Best oversized hoodie in India, hands down. The hood actually stands up without collapsing. Paid on delivery with cash seamlessly.',
        verified: true
      }
    ]
  },

  // 4. Men's Architectural Pleated Wide Trouser
  {
    id: 'kroma-m-04',
    slug: 'architectural-pleated-wide-trouser',
    name: 'Architectural Pleated Wide-Leg Trouser',
    gender: 'men',
    category: 'Cargo & Pants',
    categorySlug: 'cargo-pants',
    collection: 'men',
    price: 3299,
    compareAtPrice: 4799,
    discountPercent: 31,
    description: 'Exaggerated silhouette trousers cut with deep double reverse pleats that fall into a fluid, wide-leg hem with adjustable chrome cinch tabs at the bottom cuffs for versatile styling.',
    details: [
      'Deep double inverted pleats for dynamic kinetic drape while in motion',
      'Side waist adjusters featuring custom CNC milled solid aluminum buckles',
      'Extended waistband with concealed hook-and-bar closure',
      'Cuff hem internal snaps allowing transition from wide leg to tapered silhouette',
      'Slanted welt pockets with reinforced bar tacking'
    ],
    composition: '84% Wool, 14% Mohair, 2% Elastane',
    fabricCare: ['Gentle dry clean or cold hand wash', 'Iron on low temperature'],
    madeIn: 'Jaipur & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Deep Obsidian', hex: '#0B0C0E' },
      { name: 'Ash Grey', hex: '#4B4D54' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 29,
    featured: true,
    rating: 4.7,
    reviewsCount: 31
  },

  // 5. Men's Liquid Silver Reversible Bomber
  {
    id: 'kroma-m-05',
    slug: 'liquid-silver-reversible-bomber',
    name: 'Liquid Silver Reversible Technical Bomber',
    gender: 'men',
    category: 'Outerwear',
    categorySlug: 'outerwear',
    collection: 'new-arrivals',
    price: 7999,
    compareAtPrice: 10999,
    discountPercent: 27,
    description: 'Engineered from Japanese cold-treated reflective aerospace nylon reversing to heavy sand-washed silk charmeuse. Catches light with an ethereal liquid mercury radiance.',
    details: [
      'Dual-faced fully reversible design with heavy rib knit collar and hem',
      'Cold-treated reflective exterior fabric repellent to rain and oil',
      'Reverse body in 32mm ultra-heavy matte silk charmeuse',
      'Oversized RiRi M8 two-way silver zipper with chrome pull tag',
      'Concealed internal zip compartments for device storage'
    ],
    composition: '100% Technical Polyamide (Side A) / 100% Mulberry Silk (Side B)',
    fabricCare: ['Spot clean with damp cloth', 'Professional dry clean only'],
    madeIn: 'Tokyo & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Liquid Chromium', hex: '#C4C8D0' },
      { name: 'Void Black', hex: '#08090B' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 16,
    featured: true,
    rating: 4.9,
    reviewsCount: 19
  },

  // 6. Men's Raw Oversized Graphic Heavy Tee
  {
    id: 'kroma-m-06',
    slug: 'monolith-oversized-graphic-tee',
    name: 'Monolith 280 GSM Oversized Streetwear Tee',
    gender: 'men',
    category: 'Oversized T-Shirts',
    categorySlug: 'oversized-tees',
    collection: 'men',
    price: 1499,
    compareAtPrice: 2499,
    discountPercent: 40,
    description: 'Heavyweight 280 GSM combed cotton tee featuring dropped shoulders, a tight 1.25-inch ribbed collar that never sags, and an architectural high-density silicone typographical print.',
    details: [
      '280 GSM pre-shrunk carded organic Indian cotton',
      'High-rib neckline that maintains structural shape wash after wash',
      'Boxy drop-shoulder streetwear silhouette',
      'Anti-pilling enzyme wash treatment',
      'Laser-cut raw finished split hem'
    ],
    composition: '100% Super Combed Organic Cotton',
    fabricCare: ['Machine wash cold', 'Iron inside out', 'Do not tumble dry'],
    madeIn: 'Ludhiana & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Onyx Black', hex: '#0D0E11' },
      { name: 'Vintage Chalk', hex: '#E2E0D8' },
      { name: 'Smoked Sage', hex: '#525B56' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 75,
    featured: true,
    rating: 4.9,
    reviewsCount: 88,
    reviews: [
      {
        id: 'rev-04',
        author: 'Devendra Nair',
        city: 'Kochi',
        rating: 5,
        date: '20 Nov 2026',
        comment: 'Comparable to luxury international streetwear brands like Fear of God and Balenciaga, but tailored for Indian build and climate. Exceptional value at ₹1499.',
        verified: true
      }
    ]
  },

  // 7. Women's Sculpted Asymmetric Corset Blazer
  {
    id: 'kroma-w-01',
    slug: 'sculpted-asymmetric-corset-blazer',
    name: 'Sculpted Asymmetric Corset Blazer',
    gender: 'women',
    category: 'Tailoring',
    categorySlug: 'tailoring',
    collection: 'women',
    price: 6999,
    compareAtPrice: 9999,
    discountPercent: 30,
    description: 'A striking fusion of structured corset boning and sharp tailoring. Features internal waist-cinching architectural cords, an angled cutaway hemline, and hand-cast rhodium eyelets.',
    details: [
      'Reinforced flexible boning panels for waist definition without constriction',
      'Angled cutaway hemline designed to accentuate high-waisted trousers',
      'Padded architectural shoulders with subtle pagoda rise',
      'Silk satin lapel contrast with concealed front hook-and-eye array',
      'Fully lined in breathable cupro'
    ],
    composition: '70% Wool, 28% Silk, 2% Elastane',
    fabricCare: ['Dry clean only by luxury tailoring specialists', 'Store hanging with shoulder guards'],
    madeIn: 'Milan & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#08090B' },
      { name: 'Platinum Silver', hex: '#D1D5DB' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 15,
    featured: true,
    rating: 5.0,
    reviewsCount: 27,
    reviews: [
      {
        id: 'rev-05',
        author: 'Pooja Chhabra',
        city: 'Chandigarh',
        rating: 5,
        date: '15 Nov 2026',
        comment: 'The fit on this blazer is pure couture. Stretches slightly where needed and creates an incredible silhouette. Very satisfied with COD payment.',
        verified: true
      }
    ]
  },

  // 8. Women's Liquid Silk Wide Palazzo Trousers
  {
    id: 'kroma-w-02',
    slug: 'liquid-silk-wide-palazzo-trousers',
    name: 'Liquid Silk Fluid Palazzo Trousers',
    gender: 'women',
    category: 'Cargo & Pants',
    categorySlug: 'cargo-pants',
    collection: 'women',
    price: 3899,
    compareAtPrice: 5299,
    discountPercent: 26,
    description: 'Cut from ultra-heavy 30mm sand-washed silk with a fluid drape that cascades gracefully with every step. Features a high-rise waist with tailored architectural tuck pleats.',
    details: [
      'High-rise waist with clean waistband and invisible side zip closure',
      'Deep cascading knife pleats running down the center front of each leg',
      'Side slash pockets seamlessly integrated into vertical side seams',
      'Generous 34-inch leg sweep for maximum motion drama',
      'Anti-static breathable cupro lining'
    ],
    composition: '92% Sandwashed Mulberry Silk, 8% Lycra',
    fabricCare: ['Gentle hand wash in cold water with silk detergent or dry clean', 'Iron on silk setting while slightly damp'],
    madeIn: 'Bengaluru & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Pure Obsidian', hex: '#0B0C0E' },
      { name: 'Champagne Titanium', hex: '#C2BFB6' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 20,
    featured: true,
    rating: 4.8,
    reviewsCount: 16
  },

  // 9. Women's Structured Origami Minimal Trench
  {
    id: 'kroma-w-03',
    slug: 'structured-origami-minimal-trench',
    name: 'Structured Origami Minimal Trench Coat',
    gender: 'women',
    category: 'Outerwear',
    categorySlug: 'outerwear',
    collection: 'women',
    price: 9999,
    compareAtPrice: 14999,
    discountPercent: 33,
    description: 'Architectural outerwear featuring dramatic origami fold lapels and a storm shield. Sculpted from waterproof bonded Italian cotton gabardine with a removable magnetic belt.',
    details: [
      'Dramatic sculptural fold lapel that can be styled flat or high-fastened',
      'Water-repellent 450 GSM bonded cotton gabardine',
      'Solid CNC-milled aluminum belt buckle with laser serialization',
      'Deep welt storm pockets with magnetic closure flaps',
      'Signature metallic contrast topstitching'
    ],
    composition: '100% Water-Resistant Bonded Cotton Gabardine',
    fabricCare: ['Professional clean only', 'Wipe clean with soft damp cloth for surface marks'],
    madeIn: 'Milan & New Delhi',
    images: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Deep Obsidian', hex: '#08090B' },
      { name: 'Sand Stone', hex: '#C7BBAA' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 11,
    featured: true,
    rating: 4.9,
    reviewsCount: 25
  },

  // 10. Unisex Monolith Platform Lug Derby
  {
    id: 'kroma-u-01',
    slug: 'monolith-platform-lug-derby',
    name: 'Titanium-Welted Monolith Lug Derby',
    gender: 'unisex',
    category: 'Footwear',
    categorySlug: 'footwear',
    collection: 'best-sellers',
    price: 6499,
    compareAtPrice: 8999,
    discountPercent: 28,
    description: 'An aggressive reimagining of the classic postman derby. Handcrafted using full-grain vegetable-tanned calfskin and an ultra-lightweight sculptural Vibram lug sole with an exposed metal welt rand.',
    details: [
      'Full-grain Italian Tuscan calf leather conditioned with natural plant oils',
      'Goodyear welted construction reinforced with custom titanium wire rand',
      'Lightweight Vibram Vi-Lite lug sole with shock-absorbing foam core',
      'Calfskin-lined interior with orthotic arch memory foam footbed',
      'Waxed cotton round laces with solid sterling silver aglets'
    ],
    composition: '100% Full Grain Tuscan Calfskin, Vibram Rubber Sole',
    fabricCare: ['Condition leather quarterly with neutral beeswax balm', 'Use cedar shoe trees between wears'],
    madeIn: 'Florence & Agra Atelier',
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'High-Gloss Obsidian', hex: '#050608' },
      { name: 'Matte Charcoal', hex: '#1D1E22' }
    ],
    sizes: ['EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 22,
    featured: true,
    rating: 4.9,
    reviewsCount: 41
  },

  // 11. Unisex Cybernetic Rhodium Crossbody Bag
  {
    id: 'kroma-u-02',
    slug: 'cybernetic-rhodium-crossbody-bag',
    name: 'Cybernetic Harness Crossbody Bag',
    gender: 'unisex',
    category: 'Accessories',
    categorySlug: 'accessories',
    collection: 'new-arrivals',
    price: 2999,
    compareAtPrice: 4499,
    discountPercent: 33,
    description: 'Sculpted modular leather crossbody engineered with dual detachable utility pouches and a heavyweight curb link rhodium-plated brass shoulder chain with Fidlock magnetic safety fasteners.',
    details: [
      'Full-grain French box calf leather with scratch-resistant temper',
      'Custom solid brass hardware electroplated in hypoallergenic rhodium',
      'Dual detachable modular compartments via magnetic quick-release buckle',
      'Fidlock V-Buckle magnetic safety fastener for instant detachment',
      'Engraved atelier registration serial plate on interior pocket'
    ],
    composition: '100% French Box Calfskin, Rhodium Plated Solid Brass',
    fabricCare: ['Store in provided protective micro-fiber dust pouch', 'Avoid prolonged contact with perfumes and alcohol solutions'],
    madeIn: 'Paris & Kanpur Atelier',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Obsidian & Rhodium', hex: '#0B0C0E' },
      { name: 'Polished Silver', hex: '#C7CBD1' }
    ],
    sizes: ['One Size'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 30,
    featured: true,
    rating: 4.7,
    reviewsCount: 18
  },

  // 12. Women's Minimalist Deconstructed Cutout Knit
  {
    id: 'kroma-w-04',
    slug: 'deconstructed-cutout-merino-knit',
    name: 'Deconstructed Cutout Merino Crew Knit',
    gender: 'women',
    category: 'Hoodies',
    categorySlug: 'hoodies',
    collection: 'new-arrivals',
    price: 3699,
    compareAtPrice: 4999,
    discountPercent: 26,
    description: 'Spun from extra-fine 19.5-micron Australian merino wool. Distinct subtle laddering, exposed exterior seams, and deliberate geometric collar cutouts provide an intentional brutalist aesthetic.',
    details: [
      'Intarsia knit technique with multi-gauge tension zones',
      'Exposed overlocked outer seams in silver bonded thread',
      'Extended sleeves with thumb opening integrated into cuff',
      'Naturally thermoregulating and odor-resistant virgin fiber',
      'Rolled raw hem that curls organically with wear'
    ],
    composition: '100% Extra-Fine Merino Wool',
    fabricCare: ['Hand wash cold with wool wash only', 'Dry flat on towel, never hang'],
    madeIn: 'Biella & Ludhiana',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#0B0C0E' },
      { name: 'Chalk Bone', hex: '#D6D4CD' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 19,
    featured: false,
    rating: 4.8,
    reviewsCount: 14
  }
];

export const EDITORIAL_LOOKS = [
  {
    lookNumber: 'LOOK 01 // ARCHETYPE',
    title: 'THE COLD MONOLITH',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1400&auto=format&fit=crop',
    description: 'Drop-shoulder heavy wool outerwear matched with sculptural pleated trousers and solid titanium hardware.',
    pieces: ['Monolith Heavy Melton Wool Trench', 'Architectural Pleated Wide-Leg Trouser']
  },
  {
    lookNumber: 'LOOK 02 // CHROMATICS',
    title: 'MERCURY FLUIDITY',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop',
    description: 'Reflective aerospace nylon layered against matte cupro for an interplay of light absorption and radiance.',
    pieces: ['Liquid Silver Reversible Technical Bomber', 'Deconstructed Cutout Merino Crew Knit']
  },
  {
    lookNumber: 'LOOK 03 // BESPOKE',
    title: 'ASYMMETRIC POWER',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1400&auto=format&fit=crop',
    description: 'Avant-garde tailoring crafted for the contemporary metropolis. Defiant lines and unyielding presence.',
    pieces: ['Chroma Asymmetric Geometric Blazer', 'Titanium-Welted Monolith Lug Derby']
  }
];

export const BRAND_STORY = {
  manifesto: "KROMA was founded at the intersection of modern Indian streetwear and architectural luxury. Inspired by the unapologetic energy of contemporary Indian youth culture and the disciplined geometry of brutalist architecture, we reject temporary ephemeral trends in favor of permanent silhouettes that command attention. Every garment is constructed with high-density textiles, surgical hardware, and precision tailoring.",
  pillars: [
    {
      title: "STRUCTURAL INTEGRITY",
      body: "We construct garments using high-density textiles—from 780 GSM Melton wools and 280 GSM combed cottons to aerospace-grade reflective membranes that outlive seasonal cycles."
    },
    {
      title: "RHODIUM & SURGICAL HARDWARE",
      body: "Every buckle, zipper, button, and throat latch is custom CNC-milled or hand-cast from surgical stainless steel and hypoallergenic rhodium."
    },
    {
      title: "CASH ON DELIVERY EXCELLENCE",
      body: "We believe luxury fashion should be accessible with complete trust across all Indian PIN codes. Experience transparent, secure Cash On Delivery with zero upfront payment friction."
    }
  ]
};

// Realistic customer reviews for homepage
export const CUSTOMER_TESTIMONIALS = [
  {
    id: 't-1',
    author: 'Raghav Singhania',
    city: 'New Delhi',
    rating: 5,
    title: 'Unbelievable fabric density',
    quote: 'The 700 GSM hoodie is the best piece in my wardrobe. The weight and silhouette match international luxury brands costing 5x more. Cash on delivery was quick and hassle-free.',
    date: '16 Nov 2026',
    verified: true,
  },
  {
    id: 't-2',
    author: 'Aanya Sen',
    city: 'Mumbai',
    rating: 5,
    title: 'Couture-level tailoring at home',
    quote: 'The Corset Blazer made heads turn at the gallery opening. True to size, exquisite lining, and the packaging was pure luxury.',
    date: '10 Nov 2026',
    verified: true,
  },
  {
    id: 't-3',
    author: 'Vikramaditya Iyer',
    city: 'Bengaluru',
    rating: 5,
    title: 'The perfect Indian streetwear brand',
    quote: 'Kwabey gave us great graphic tees, but KROMA elevated the game into true architectural high-fashion streetwear. The delivery to Indiranagar took only 3 days.',
    date: '02 Nov 2026',
    verified: true,
  }
];

// Instagram / Editorial gallery images
export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
    tag: '@kroma.official #KromaSilhouette'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    tag: '@kroma.official #AtelierMonolith'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    tag: '@kroma.official #ObsidianGenesis'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
    tag: '@kroma.official #BespokeTailoring'
  },
  {
    id: 'ig-5',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop',
    tag: '@kroma.official #LiquidMonolith'
  },
  {
    id: 'ig-6',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    tag: '@kroma.official #NewDelhiStreetwear'
  }
];
