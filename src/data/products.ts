import { getCollection, type CollectionEntry } from 'astro:content';

export type Product = {
  slug: string;
  image: string;
  gallery: string[];
  name: string;
  price: number;
  rating: number;
  ratingCount: number;
  sold: number;
  description: string;
  sizeLabel: string;
  sizes: string[];
  colorLabel: string;
  colors: string[];
  weight: number;
  cod: boolean;
  order: number;
};

const fallbackImage = '/images/product-fallback.svg';

const toProduct = (entry: CollectionEntry<'products'>): Product => ({
  slug: entry.id,
  image: entry.data.image ?? fallbackImage,
  gallery:
    entry.data.gallery.length > 0
      ? entry.data.gallery
      : [entry.data.image ?? fallbackImage],
  name: entry.data.title,
  price: entry.data.price,
  rating: entry.data.rating,
  ratingCount: entry.data.ratingCount,
  sold: entry.data.sold,
  description: entry.data.description,
  sizeLabel: entry.data.sizeLabel,
  sizes: entry.data.sizes,
  colorLabel: entry.data.colorLabel,
  colors: entry.data.colors,
  weight: entry.data.weight,
  cod: entry.data.cod,
  order: entry.data.order,
});

export const getProducts = async (): Promise<Product[]> =>
  (await getCollection('products')).map(toProduct).sort((a, b) => a.order - b.order);

export const getProductBySlug = async (slug: string | undefined): Promise<Product | undefined> => {
  if (!slug) return undefined;
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
};
