export const site = {
  url: 'https://onlinebandung.com',
  name: 'OnlineBandung.com',
  shortName: 'OnlineBandung',
  tagline: 'Toko Online, Layanan Info Jasa Di Bandung',
  description:
    'Temukan berbagai produk lokal, layanan jasa profesional, hingga info menarik seputar Bandung di OnlineBandung.com.',
  keywords:
    'toko online Bandung, layanan jasa Bandung, jasa profesional Bandung, info Bandung, produk lokal Bandung, OnlineBandung.com',
  language: 'id',
  locale: 'id-ID',
  ogLocale: 'id_ID',
  themeColor: '#050912',
  logo: '/images/logo.png',
  logoMark: '/images/logo-mark.svg',
  defaultOgImage: '/images/og-default.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  rss: '/rss.xml',
  twitter: '',
  whatsapp: '6281320006104',
  social: {
    instagram: 'https://instagram.com/kaospolosbandung',
  },
  author: {
    name: 'Tim OnlineBandung',
    url: '/about',
  },
  contact: {
    telephone: '+62-813-2000-6104',
    email: 'hello@kaospolosbandung.com',
    areaServed: 'ID',
  },
  address: {
    locality: 'Bandung',
    region: 'Jawa Barat',
    country: 'ID',
  },
} as const;

export const absoluteUrl = (path = '/') => {
  const url = new URL(path, site.url);
  const isFilePath = /\.[a-z0-9]{2,5}$/i.test(url.pathname);
  if (!isFilePath && !url.pathname.endsWith('/')) {
    url.pathname = `${url.pathname}/`;
  }
  return url.href;
};

export const resolveImageUrl = (src: string) =>
  src.startsWith('http') ? src : absoluteUrl(src);

export const imageMimeType = (src: string) => {
  const path = src.split('?')[0].toLowerCase();
  if (path.endsWith('.png')) return 'image/png';
  if (path.endsWith('.jpg') || path.endsWith('.jpeg')) return 'image/jpeg';
  if (path.endsWith('.webp')) return 'image/webp';
  if (path.endsWith('.avif')) return 'image/avif';
  if (path.endsWith('.gif')) return 'image/gif';
  return 'image/svg+xml';
};
