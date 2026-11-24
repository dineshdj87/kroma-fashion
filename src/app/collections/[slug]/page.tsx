import { notFound } from 'next/navigation';
import { CollectionView } from '@/components/CollectionView';
import { COLLECTIONS, PRODUCTS } from '@/data/products';

export default async function DynamicCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug);

  // If not found in static collections, check matching category slug or fallback
  const fallbackCollection = {
    id: `col-${slug}`,
    slug: slug,
    title: slug.replace(/-/g, ' ').toUpperCase(),
    subtitle: 'KROMA ATELIER CAPSULE',
    tagline: 'LIMITED NUMBERED RELEASES',
    editorialImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop',
    description: `Curated silhouettes under the ${slug.replace(/-/g, ' ')} archive. Engineered with high-density textiles and Cash on Delivery convenience.`,
  };

  const matchingProducts = PRODUCTS.filter(
    (p) =>
      p.collection === slug ||
      p.categorySlug === slug ||
      p.gender === slug
  );

  return (
    <CollectionView
      collection={collection || fallbackCollection}
      initialProducts={matchingProducts.length > 0 ? matchingProducts : PRODUCTS}
    />
  );
}
