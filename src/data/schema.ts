import { absoluteUrl } from './site';
import type { Product } from './products';

export const productReference = (product: Product) => ({
  '@id': `${absoluteUrl(`/product/${product.slug}`)}#product`,
});
