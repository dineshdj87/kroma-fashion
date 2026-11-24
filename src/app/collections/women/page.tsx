import { Metadata } from 'next';
import { CollectionView } from '@/components/CollectionView';
import { COLLECTIONS, PRODUCTS } from '@/data/products';

export const metadata: Metadata = {
  title: "Women's Collection — KROMA Atelier",
  description: "Discover KROMA Women's haute couture: structured corset blazers, fluid silk palazzos, deconstructed merino knitwear, and architectural outerwear. Cash on delivery available.",
};

export default function WomensCollectionPage() {
  const collection = COLLECTIONS.find((c) => c.slug === 'women') || {
    id: 'col-women',
    slug: 'women',
    title: "WOMEN'S COLLECTION",
    subtitle: 'ARCHITECTURAL DRAPERY & AVANT-GARDE SILHOUETTES',
    tagline: 'STRUCTURED CORSET BLAZERS, FLUID PALAZZOS & HIGH-GLOSS SILK',
    editorialImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    description: 'An audacious statement in modern Indian minimalism. Exaggerated lapels, fluid cupro silhouettes, structured waistlines, and cold-treated metallic finishes.',
    gender: 'women' as const,
  };

  const womensProducts = PRODUCTS.filter(
    (p) => p.gender === 'women' || p.gender === 'unisex'
  );

  return <CollectionView collection={collection} initialProducts={womensProducts} />;
}
