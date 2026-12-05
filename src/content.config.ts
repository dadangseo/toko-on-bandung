import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SHIPPING_METHODS } from './data/shipping';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: z.coerce.date().optional(),
    category: z.string().default('Info'),
    image: z.string().nullable().default(null),
    relatedProducts: z.array(z.string()).default([]),
  }),
});

const jasa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jasa' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    serviceType: z.string().default('Jasa Kaos Custom'),
    price: z.number().default(0),
    whatsapp: z.string().default(''),
    image: z.string().nullable().default(null),
    features: z.array(z.string()).default([]),
    relatedProducts: z.array(z.string()).default([]),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    price: z.number().default(0),
    weight: z.number().default(0),
    rating: z.number().default(5),
    ratingCount: z.number().default(0),
    sold: z.number().default(0),
    reviews: z
      .array(
        z.object({
          author: z.string().default('Pelanggan'),
          rating: z.number().default(5),
          date: z.string().default(''),
          body: z.string().default(''),
        })
      )
      .default([]),
    category: z.string().default(''),
    image: z.string().nullable().default(null),
    gallery: z.array(z.string()).default([]),
    sizeLabel: z.string().default('Ukuran'),
    sizes: z.array(z.object({ size: z.string(), price: z.number().nullish() })).default([]),
    colorLabel: z.string().default('Warna'),
    colors: z.array(z.string()).default([]),
    description: z.string().default(''),
    cod: z.boolean().default(true),
    shippingMethods: z.array(z.enum(SHIPPING_METHODS)).default([...SHIPPING_METHODS]),
  }),
});

// 👇 4. SKEMA VALIDASI BARU UNTUK LANDING PAGE (ROOT-LEVEL & SUPER SEO)
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdoc}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    isLandingPage: z.boolean().optional().default(false),
    landingType: z.enum(['product', 'service']).optional().default('service'),
    businessProfile: z
      .enum(['generic', 'ibiru', 'kaosStore', 'custom'])
      .optional()
      .default('generic'),
    customBusinessProfile: z
      .object({
        type: z.enum(['Organization', 'LocalBusiness', 'ClothingStore']).default('Organization'),
        name: z.string().default(''),
        alternateName: z.string().default(''),
        telephone: z.string().default(''),
        sameAs: z.array(z.string()).default([]),
        image: z.string().nullable().default(null),
        priceRange: z.string().default(''),
        address: z
          .object({
            streetAddress: z.string().default(''),
            addressLocality: z.string().default(''),
            addressRegion: z.string().default(''),
            postalCode: z.string().default(''),
            addressCountry: z.string().default('ID'),
          })
          .default({
            streetAddress: '',
            addressLocality: '',
            addressRegion: '',
            postalCode: '',
            addressCountry: 'ID',
          }),
      })
      .optional(),
    landingWhatsapp: z.string().optional().default(''),

    // 👇 TAMBAHAN BARU: BRANDING HEADER LANDING PAGE
    brandLogo: z.string().nullable().optional().default(null),
    brandName: z.string().optional().default(''),
    brandTagline: z.string().optional().default(''),
    // 👆 AKHIR TAMBAHAN BARU

    services: z
      .array(
        z.object({
          title: z.string().default(''),
          description: z.string().default(''),
          image: z.string().nullable().optional().default(null),
          alt: z.string().default(''),
          whatsappMessage: z.string().default(''),
        })
      )
      .optional()
      .default([]),
    seo: z.object({
      metaTitle: z.string().default(''),
      metaDescription: z.string().default(''),
      openGraphImage: z.string().nullable().optional().default(null),
    }).optional(),
  }),
});

// Daftarkan 'pages' ke dalam daftar export utama Astro
export const collections = { blog, jasa, products, pages };
