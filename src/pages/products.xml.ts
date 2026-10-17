import type { APIRoute } from 'astro';
import { getProducts } from '../data/products';
import { site, absoluteUrl } from '../data/site';

export const prerender = true;

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

const escapeXml = (value: string) => value.replace(/[&<>"']/g, (char) => ESCAPES[char] ?? char);

const GOOGLE_PRODUCT_CATEGORY = escapeXml('Apparel & Accessories > Clothing > Shirts & Tops');

export const GET: APIRoute = async () => {
  const products = await getProducts();

  const items = products
    .flatMap((product) =>
      product.sizes.flatMap((variant) =>
        product.colors.map((color) => {
          const size = variant.size;
          const variantId = `${product.slug}-${size}-${color}`.replace(/\s+/g, '-');
          return `    <item>
      <g:id>${escapeXml(variantId)}</g:id>
      <g:item_group_id>${escapeXml(product.slug)}</g:item_group_id>
      <g:title>${escapeXml(`${product.name} ${color} ${size}`)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${absoluteUrl(`/product/${product.slug}`)}</g:link>
      <g:image_link>${absoluteUrl(product.gallery[0])}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:price>${variant.price} IDR</g:price>
      <g:condition>new</g:condition>
      <g:brand>${escapeXml(site.name)}</g:brand>
      <g:mpn>${escapeXml(`KPB-${product.slug}`)}</g:mpn>
      <g:google_product_category>${GOOGLE_PRODUCT_CATEGORY}</g:google_product_category>
      <g:product_type>Kaos Polos</g:product_type>
      <g:gender>unisex</g:gender>
      <g:age_group>adult</g:age_group>
      <g:size>${escapeXml(size)}</g:size>
      <g:color>${escapeXml(color)}</g:color>
      <g:shipping_weight>${product.weight} g</g:shipping_weight>
    </item>`;
        }),
      ),
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${absoluteUrl('/')}</link>
    <description>${escapeXml(site.description)}</description>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
