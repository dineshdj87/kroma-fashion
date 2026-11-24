import { Metadata } from 'next';
import { CollectionView } from '@/components/CollectionView';
import { COLLECTIONS, PRODUCTS } from '@/data/products';

export const metadata: Metadata = {
  title: 'New Arrivals // 2026 — KROMA',
  description: 'The latest drops from KROMA Studio. Experimental silhouettes, limited batch drops, and fresh outerwear releases. 100% Cash on Delivery across India.',
};

export default function NewArrivalsPage() {
  const collection = COLLECTIONS.find((c) => c.slug === 'new-arrivals') || {
    id: 'col-new-arrivals',
    slug: 'new-arrivals',
    title: 'NEW ARRIVALS // 2026',
    subtitle: 'SPRING / SUMMER ATELIER CAPSULE',
    tagline: 'RECENTLY UNVEILED EXPERIMENTAL SILHOUETTES',
    editorialImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop',
    description: 'The latest drops straight from the KROMA studio. Strictly limited batches with numbered allocations and bespoke craftsmanship.',
  };

  const newProducts = PRODUCTS.filter((p) => p.isNew);

  return <CollectionView collection={collection} initialProducts={newProducts} />;
}
