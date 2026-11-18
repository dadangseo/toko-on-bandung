import { getCollection, type CollectionEntry } from 'astro:content';
import type { ShippingMethod } from './shipping';

export type ProductSize = {
  size: string;
  price: number;
};

export type ProductReview = {
  author: string;
  rating: number;
  date: string;
  body: string;
};

export type Product = {
  slug: string;
  image: string;
  gallery: string[];
  name: string;
  price: number;
  minPrice: number;
  maxPrice: number;
  hasPriceRange: boolean;
  rating: number;
  ratingCount: number;
  sold: number;
  description: string;
  sizeLabel: string;
  sizes: ProductSize[];
  colorLabel: string;
  colors: string[];
  weight: number;
  cod: boolean;
  shippingMethods: ShippingMethod[];
  order: number;
  category: string;
  reviews: ProductReview[];
};

const fallbackImage = '/images/product-fallback.svg';

const toProduct = (entry: CollectionEntry<'products'>): Product => {
  const sizes = entry.data.sizes.map((variant) => ({
    size: variant.size,
    price: variant.price ?? entry.data.price,
  }));
  const prices = sizes.map((variant) => variant.price);
  const minPrice = prices.length > 0 ? Math.min(...prices) : entry.data.price;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : entry.data.price;

  return {
    slug: entry.id,
    image: entry.data.image ?? fallbackImage,
    gallery:
      entry.data.gallery.length > 0
        ? entry.data.gallery
        : [entry.data.image ?? fallbackImage],
    name: entry.data.title,
    price: entry.data.price,
    minPrice,
    maxPrice,
    hasPriceRange: minPrice !== maxPrice,
    rating: entry.data.rating,
    ratingCount: entry.data.ratingCount,
    sold: entry.data.sold,
    description: entry.data.description,
    sizeLabel: entry.data.sizeLabel,
    sizes,
    colorLabel: entry.data.colorLabel,
    colors: entry.data.colors,
    weight: entry.data.weight,
    cod: entry.data.cod,
    shippingMethods: entry.data.shippingMethods,
    order: entry.data.order,
    category: entry.data.category,
    reviews: entry.data.reviews,
  };
};

export const getProducts = async (): Promise<Product[]> =>
  (await getCollection('products')).map(toProduct).sort((a, b) => a.order - b.order);

export const getProductBySlug = async (slug: string | undefined): Promise<Product | undefined> => {
  if (!slug) return undefined;
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
};

export const priceLabel = (product: Product): string =>
  product.hasPriceRange
    ? `Mulai dari Rp ${product.minPrice.toLocaleString('id-ID')}`
    : `Rp ${product.price.toLocaleString('id-ID')}`;
