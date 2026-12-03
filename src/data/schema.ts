import { site, absoluteUrl } from './site';
import type { Product } from './products';
import { shippingDetails, merchantReturnPolicy } from './offers';

export const productMention = (product: Product) => {
  const reviews = product.reviews;
  const reviewCount = reviews.length;

  return {
    '@type': 'Product',
    '@id': `${absoluteUrl(`/product/${product.slug}`)}#product`,
    name: product.name,
    description: product.description,
    image: absoluteUrl(product.gallery[0] ?? product.image),
    url: absoluteUrl(`/product/${product.slug}`),
    brand: { '@id': `${site.url}/#organization` },
    seller: { '@id': `${site.url}/#organization` },
    ...(reviewCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Number(
              (reviews.reduce((total, review) => total + review.rating, 0) / reviewCount).toFixed(1)
            ),
            bestRating: 5,
            worstRating: 1,
            ratingCount: reviewCount,
          },
          review: reviews.map((review) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: review.author },
            ...(review.date ? { datePublished: review.date } : {}),
            ...(review.body ? { reviewBody: review.body } : {}),
            reviewRating: {
              '@type': 'Rating',
              ratingValue: review.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }
      : {}),
    offers: {
      '@type': 'Offer',
      price: product.minPrice,
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(`/product/${product.slug}`),
      shippingDetails,
      hasMerchantReturnPolicy: merchantReturnPolicy,
    },
  };
};
