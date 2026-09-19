export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  category: string;
  image: string;
  paragraphs: string[];
  relatedSlugs: string[];
};

export const blogArticles: BlogArticle[] = [
  {
    slug: 'cara-memilih-kaos-polos-berkualitas',
    title: 'Cara Memilih Kaos Polos Berkualitas untuk Dipakai Sehari-hari',
    description: 'Panduan singkat memilih bahan, ukuran, dan detail jahitan kaos polos yang nyaman untuk aktivitas harian.',
    pubDate: '2026-09-10',
    category: 'Panduan',
    image: '/images/hero-fallback.svg',
    paragraphs: [
      'Kaos polos yang baik dimulai dari bahan yang nyaman dan sesuai dengan aktivitas. Katun combed terasa lembut, menyerap keringat, dan mudah dipadukan untuk berbagai gaya.',
      'Selain bahan, perhatikan kerapian jahitan, ketebalan kain, dan ukuran bahu. Pilih ukuran yang memberi ruang gerak tanpa terlihat terlalu longgar.',
    ],
    relatedSlugs: ['kaos-polos-basic-cotton', 'kaos-polos-premium-navy'],
  },
  {
    slug: 'ide-outfit-kaos-polos-bandung',
    title: 'Ide Outfit dengan Kaos Polos Bandung untuk Gaya Santai',
    description: 'Inspirasi padu padan kaos polos untuk tampilan kasual, streetwear, dan kebutuhan komunitas.',
    pubDate: '2026-09-05',
    category: 'Gaya',
    image: '/images/hero-fallback.svg',
    paragraphs: [
      'Kaos polos adalah dasar outfit yang fleksibel. Padukan warna netral dengan denim dan sneakers untuk gaya santai yang mudah dipakai setiap hari.',
      'Untuk nuansa streetwear, gunakan potongan oversize bersama celana cargo atau outer ringan. Pilih warna yang senada agar tampilan tetap rapi.',
    ],
    relatedSlugs: ['kaos-polos-bandung-oversize', 'kaos-polos-streetwear'],
  },
];

export const getBlogArticle = (slug: string | undefined) =>
  blogArticles.find((article) => article.slug === slug);
