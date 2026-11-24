import { Metadata } from 'next';
import { CollectionView } from '@/components/CollectionView';
import { COLLECTIONS, PRODUCTS } from '@/data/products';

export const metadata: Metadata = {
  title: "Men's Collection — KROMA Luxury Fashion",
  description: "Explore KROMA Men's fashion: heavy 280 GSM oversized t-shirts, 780 GSM Melton wool trench coats, geometric tailored blazers, and wide-leg trousers. Cash on delivery available.",
};

export default function MensCollectionPage() {
  const collection = COLLECTIONS.find((c) => c.slug === 'men') || {
    id: 'col-men',
    slug: 'men',
    title: "MEN'S COLLECTION",
    subtitle: 'MODERN INDIAN STREETWEAR & BESPOKE TAILORING',
    tagline: 'SCULPTURAL DROP-SHOULDERS, OVERSIZED TEES & TECHNICAL CARGOS',
    editorialImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop',
    description: 'Engineered for commanding presence. Double-breasted Melton wool overcoats, razor-sharp geometric blazers, heavyweight loopback French terry, and relaxed modular utility pants.',
    gender: 'men' as const,
  };

  const mensProducts = PRODUCTS.filter(
    (p) => p.gender === 'men' || p.gender === 'unisex'
  );

  return <CollectionView collection={collection} initialProducts={mensProducts} />;
}
