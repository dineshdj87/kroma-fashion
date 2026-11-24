import { Metadata } from 'next';
import { CollectionView } from '@/components/CollectionView';
import { COLLECTIONS, PRODUCTS } from '@/data/products';

export const metadata: Metadata = {
  title: 'Best Sellers — KROMA Archive Icons',
  description: 'Our most coveted silhouettes: 700 GSM French terry hoodies, titanium-welted platform derbies, and pleated wide trousers. Cash on delivery accepted.',
};

export default function BestSellersPage() {
  const collection = COLLECTIONS.find((c) => c.slug === 'best-sellers') || {
    id: 'col-best-sellers',
    slug: 'best-sellers',
    title: 'ATELIER BEST SELLERS',
    subtitle: 'PERMANENT ARCHIVE ICONS',
    tagline: 'THE MOST COVETED DESIGNS IN MODERN INDIAN FASHION',
    editorialImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop',
    description: 'Signature silhouettes that defined the KROMA aesthetic: oversized French terry hoodies, titanium-welted derbies, and pleat-front architectural trousers.',
  };

  const bestProducts = PRODUCTS.filter((p) => p.isBestSeller);

  return <CollectionView collection={collection} initialProducts={bestProducts} />;
}
