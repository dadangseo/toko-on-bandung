export const site = {
  url: 'https://toko-on-bandung.dadangsupriadi104.workers.dev',
  name: 'Kaos Polos Bandung',
  shortName: 'Kaos Polos Bandung',
  tagline: 'Toko Kaos Polos Premium Bandung',
  description:
    'Kaos polos premium Bandung untuk kebutuhan harian, event, dan merchandise',
  keywords:
    'kaos polos Bandung, toko kaos polos Bandung, kaos premium Bandung, kaos polos premium, kaos Bandung, baju polos Bandung, merch kaos Bandung',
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
  whatsapp: '628121234567890',
  social: {
    instagram: 'https://instagram.com/kaospolosbandung',
  },
  author: {
    name: 'Tim Kaos Polos Bandung',
    url: '/about',
  },
  contact: {
    telephone: '+62-812-3456-7890',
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
