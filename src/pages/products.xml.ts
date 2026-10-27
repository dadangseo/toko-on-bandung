import type { APIRoute } from 'astro';
import { getProducts, type Product } from '../data/products';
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

const buildItem = (product: Product, size: string, price: number, color: string) => {
  const variantId = [product.slug, size, color].filter(Boolean).join('-').replace(/\s+/g, '-');
  const title = [product.name, color, size].filter(Boolean).join(' ');
  const lines = [
    `<g:id>${escapeXml(variantId)}</g:id>`,
    `<g:item_group_id>${escapeXml(product.slug)}</g:item_group_id>`,
    `<g:title>${escapeXml(title)}</g:title>`,
    `<g:description>${escapeXml(product.description)}</g:description>`,
    `<g:link>${absoluteUrl(`/product/${product.slug}`)}</g:link>`,
    `<g:image_link>${absoluteUrl(product.gallery[0])}</g:image_link>`,
    ...product.gallery
      .slice(1, 11)
      .map((image) => `<g:additional_image_link>${absoluteUrl(image)}</g:additional_image_link>`),
    '<g:availability>in_stock</g:availability>',
    `<g:price>${price.toFixed(2)} IDR</g:price>`,
    '<g:condition>new</g:condition>',
    `<g:brand>${escapeXml(site.name)}</g:brand>`,
    `<g:mpn>${escapeXml(`KPB-${product.slug}`)}</g:mpn>`,
  ];

  if (product.category) {
    lines.push(`<g:google_product_category>${escapeXml(product.category)}</g:google_product_category>`);
  }
  if (size) lines.push(`<g:size>${escapeXml(size)}</g:size>`);
  if (color) lines.push(`<g:color>${escapeXml(color)}</g:color>`);

  lines.push(
    '<g:shipping>',
    '  <g:country>ID</g:country>',
    '  <g:price>0.00 IDR</g:price>',
    '</g:shipping>',
    `<g:shipping_weight>${product.weight} g</g:shipping_weight>`,
  );

  return `    <item>\n      ${lines.join('\n      ')}\n    </item>`;
};

export const GET: APIRoute = async () => {
  const products = await getProducts();

  const items = products
    .flatMap((product) => {
      const sizes = product.sizes.length > 0 ? product.sizes : [{ size: '', price: product.price }];
      const colors = product.colors.length > 0 ? product.colors : [''];

      return sizes.flatMap((variant) =>
        colors.map((color) => buildItem(product, variant.size, variant.price, color)),
      );
    })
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
