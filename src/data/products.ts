export type Product = {
  id: number;
  slug: string;
  image: string;
  galleryImage: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  sold: number;
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  weight: number;
};

export const products: Product[] = [
  {
    id: 1,
    slug: 'kaos-polos-basic-cotton',
    image: '/images/products/basic-cotton.svg',
    galleryImage: '/images/products/basic-cotton.png',
    name: 'Kaos Polos Basic Cotton',
    price: 59900,
    rating: 4.8,
    reviews: 125,
    sold: 1240,
    description:
      'Kaos polos basic cotton dengan bahan halus, nyaman dipakai, dan cocok untuk kebutuhan harian maupun komunitas.',
    details: [
      'Bahan katun combed premium',
      'Nyaman dipakai sepanjang hari',
      'Jahitan rapi dan tahan lama',
      'Cocok untuk kebutuhan harian dan event',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Gray', 'White'],
    weight: 200,
  },
  {
    id: 2,
    slug: 'kaos-polos-premium-navy',
    image: '/images/products/premium-navy.svg',
    galleryImage: '/images/products/premium-navy.png',
    name: 'Kaos Polos Premium Navy',
    price: 69900,
    rating: 4.7,
    reviews: 109,
    sold: 860,
    description:
      'Kaos polos premium warna navy dengan tekstur lembut, fit pas, dan tampil elegan untuk daily wear.',
    details: [
      'Warna navy premium tidak mudah luntur',
      'Cocok untuk daily wear maupun outfit santai',
      'Ketebalan nyaman dan anti gatal',
      'Bahan premium dengan nyaman berbahan tinggi',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Stone', 'Cream'],
    weight: 220,
  },
  {
    id: 3,
    slug: 'kaos-polos-bandung-oversize',
    image: '/images/products/oversize.svg',
    galleryImage: '/images/products/oversize.png',
    name: 'Kaos Polos Bandung Oversize',
    price: 79900,
    rating: 4.9,
    reviews: 214,
    sold: 1580,
    description:
      'Kaos oversize Bandung dengan potongan santai dan bahan premium, ideal untuk gaya streetwear yang nyaman.',
    details: [
      'Oversize pas untuk gaya streetwear',
      'Bahan premium dan nyaman',
      'Cocok untuk komunitas dan acara',
      'Potongan longline yang stylish',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Ash', 'Milo'],
    weight: 240,
  },
  {
    id: 4,
    slug: 'kaos-polos-heavy-cotton',
    image: '/images/products/heavy-cotton.svg',
    galleryImage: '/images/products/heavy-cotton.png',
    name: 'Kaos Polos Heavy Cotton',
    price: 89000,
    rating: 4.8,
    reviews: 176,
    sold: 1120,
    description:
      'Heavy cotton yang tebal, solid, dan tahan lama untuk tampilan premium dengan rasa nyaman maksimal.',
    details: [
      'Heavy cotton lebih padat dan premium',
      'Tampilan lebih formal namun tetap nyaman',
      'Cocok untuk merchandise dan kebutuhan harian',
      'Kuat dan tahan lama',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Black', 'Sand', 'Olive'],
    weight: 260,
  },
  {
    id: 5,
    slug: 'kaos-polos-streetwear',
    image: '/images/products/streetwear.svg',
    galleryImage: '/images/products/streetwear.png',
    name: 'Kaos Polos Streetwear',
    price: 95000,
    rating: 4.7,
    reviews: 142,
    sold: 940,
    description:
      'Kaos streetwear dengan fit modern dan bahan nyaman, cocok untuk gaya santai dengan tampilan premium.',
    details: [
      'Fit modern untuk gaya streetwear',
      'Bahan nyaman dan tidak panas',
      'Desain simple namun premium',
      'Ideal untuk daily outfit',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'Cream', 'Navy'],
    weight: 230,
  },
  {
    id: 6,
    slug: 'kaos-polos-event-bandung',
    image: '/images/products/event-bandung.svg',
    galleryImage: '/images/products/event-bandung.png',
    name: 'Kaos Polos Event Bandung',
    price: 109000,
    rating: 5,
    reviews: 96,
    sold: 480,
    description:
      'Kaos event Bandung dengan kualitas premium, cocok untuk komunitas, acara, dan kebutuhan merchandise.',
    details: [
      'Bahan premium untuk kebutuhan acara',
      'Tahan lama dan nyaman saat dipakai lama',
      'Ideal untuk komunitas dan merchandise',
      'Ukuran presisi untuk fit optimal',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Green', 'Red'],
    weight: 250,
  },
];

export const getProductBySlug = (slug: string | undefined) =>
  products.find((product) => product.slug === slug);
