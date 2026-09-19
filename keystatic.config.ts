import { config, fields, collection } from '@keystatic/core';

export default config({
  // Mode lokal saat develop, otomatis beralih ke cloud saat deploy
  storage: import.meta.env.MODE === 'development'
    ? { kind: 'local' }
    : { kind: 'github', repo: 'dadangseo/toko-on-bandung' },

  collections: {
    // 1. DOKUMEN PRODUK
    products: collection({
      label: 'Katalog Produk',
      slugField: 'title',
      path: 'src/content/products/*',
      format: { data: 'json' }, // Menyimpan metadata dalam bentuk JSON agar rapi
      schema: {
        title: fields.text({ label: 'Nama Produk' }),
        price: fields.number({ label: 'Harga (Rupiah)' }),
        weight: fields.number({ label: 'Berat Produk (Gram)' }),
        image: fields.image({
          label: 'Foto Produk',
          directory: 'public/images/uploads',
          publicPath: '/images/uploads',
        }),
        sizes: fields.array(fields.text({ label: 'Ukuran' }), {
          label: 'Pilihan Ukuran',
          itemLabel: props => props.value,
        }),
        colors: fields.array(fields.text({ label: 'Warna' }), {
          label: 'Pilihan Warna',
          itemLabel: props => props.value,
        }),
        description: fields.text({ label: 'Deskripsi Singkat (SEO)' }),
        content: fields.mdx({ label: 'Detail & Spesifikasi Lengkap Produk' }),
      },
    }),

    // 2. DOKUMEN ARTIKEL / BLOG
    blog: collection({
      label: 'Artikel & Gaya',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.text({ label: 'Judul Artikel' }),
        description: fields.text({ label: 'Deskripsi Singkat' }),
        pubDate: fields.date({ label: 'Tanggal Rilis' }),
        image: fields.image({
          label: 'Gambar Sampul',
          directory: 'public/images/uploads',
          publicPath: '/images/uploads',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Kategori / Tags',
        }),
        content: fields.mdx({ label: 'Isi Konten Artikel' }),
      },
    }),
  },
});
