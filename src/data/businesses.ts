import { absoluteUrl, site } from './site';

export const ibiruBusiness = {
  '@type': 'LocalBusiness',
  '@id': `${site.url}/#ibiru`,
  name: 'Air Bersih Online Bandung | iBiru',
  alternateName: 'iBiru',
  url: absoluteUrl('/jasa/air-bersih-bandung'),
  sameAs: ['https://g.page/r/CefuLnpu8ZYoEBM'],
  image: absoluteUrl('/images/uploads/pemasok-air-bersih-bandung/seo/openGraphImage.jpg'),
  priceRange:
    'Mulai sekitar Rp250.000 per tangki untuk area dekat Cibiru; harga bergantung kapasitas dan lokasi',
  telephone: '+62-813-2000-6104',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Cilengkrang 1 No.151, Cisurupan, Kecamatan Cibiru',
    addressLocality: 'Bandung',
    addressRegion: 'Jawa Barat',
    postalCode: '40614',
    addressCountry: 'ID',
  },
};

export const kaosStoreBusiness = {
  '@type': 'ClothingStore',
  '@id': `${site.url}/#kaos-store`,
  name: 'Toko Kaos Polos Bandung - TKP Bandung',
  alternateName: 'ADD+',
  url: absoluteUrl('/toko-kaos-polos-bandung'),
  sameAs: ['https://g.page/r/CQNy3zuUEnGREBM'],
  image: absoluteUrl('/images/uploads/toko-kaos-polos-bandung/seo/openGraphImage.avif'),
  priceRange: 'Harga grosir bergantung pada model dan jumlah pesanan',
  telephone: '+62-857-2100-0205',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Temanggung No.14 Lt 2B, Antapani Kidul, Kecamatan Antapani',
    addressLocality: 'Bandung',
    addressRegion: 'Jawa Barat',
    postalCode: '40291',
    addressCountry: 'ID',
  },
};
