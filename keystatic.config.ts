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
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Nama Produk' } }),
        order: fields.integer({
          label: 'Urutan Tampil',
          description: 'Angka lebih kecil tampil lebih dulu. Kosongkan untuk menaruh di akhir.',
          validation: { isRequired: false },
        }),
        price: fields.number({ label: 'Harga (Rupiah)' }),
        weight: fields.number({ label: 'Berat Produk (Gram)' }),
        rating: fields.number({ label: 'Rating (0-5)' }),
        ratingCount: fields.number({
          label: 'Jumlah Rating',
          description:
            'Total jumlah rating, dipakai untuk structured data Google (bintang di hasil pencarian). Bukan jumlah terjual.',
        }),
        sold: fields.number({ label: 'Jumlah Terjual' }),
        category: fields.select({
          label: 'Kategori Google',
          description:
            'Kategori produk untuk Google Merchant (structured data & feed). Pilih yang paling sesuai, atau "Tanpa kategori" jika tidak yakin.',
          options: [
            { label: 'Kaos / Atasan', value: 'Apparel & Accessories > Clothing > Shirts & Tops' },
            { label: 'Pakaian lainnya', value: 'Apparel & Accessories > Clothing' },
            { label: 'Aksesoris pakaian', value: 'Apparel & Accessories > Clothing Accessories' },
            { label: 'Tas & Dompet', value: 'Apparel & Accessories > Handbags, Wallets & Cases' },
            { label: 'Sepatu', value: 'Apparel & Accessories > Shoes' },
            { label: 'Perhiasan & Jam', value: 'Apparel & Accessories > Jewelry' },
            { label: 'Mesin / Industri', value: 'Business & Industrial' },
            { label: 'Tanpa kategori', value: '' },
          ],
          defaultValue: '',
        }),
        image: fields.image({
          label: 'Foto Produk (Kartu & Listing)',
          directory: 'public/images/products',
          publicPath: '/images/products',
        }),
        gallery: fields.array(
          fields.image({
            label: 'Gambar',
            directory: 'public/images/products',
            publicPath: '/images/products',
          }),
          {
            label: 'Galeri Gambar Produk',
            description:
              'Beberapa foto produk (depan, detail, dll). Gambar pertama dipakai sebagai gambar utama.',
            itemLabel: props => props.value?.filename ?? 'Gambar',
          }
        ),
        sizeLabel: fields.text({
          label: 'Nama Varian Ukuran',
          description:
            'Judul di atas pilihan ukuran, mis. "Ukuran" atau "Size". Kosongkan jika tidak ingin menampilkan judul.',
          defaultValue: 'Ukuran',
        }),
        sizes: fields.array(
          fields.object({
            size: fields.text({ label: 'Ukuran' }),
            price: fields.number({
              label: 'Harga (Rupiah)',
              description: 'Kosongkan untuk memakai harga dasar produk.',
              validation: { isRequired: false },
            }),
          }),
          {
            label: 'Pilihan Varian',
            itemLabel: props => props.fields.size.value || 'Ukuran',
          }
        ),
        colorLabel: fields.text({
          label: 'Nama Varian Warna',
          description:
            'Judul di atas pilihan warna, mis. "Warna" atau "Color". Kosongkan jika tidak ingin menampilkan judul.',
          defaultValue: 'Warna',
        }),
        colors: fields.array(fields.text({ label: 'Warna' }), {
          label: 'Pilihan Varian',
          itemLabel: props => props.value,
        }),
        description: fields.text({ label: 'Deskripsi Singkat (SEO)' }),
        cod: fields.checkbox({
          label: 'Aktifkan COD (Cash On Delivery)',
          description:
            'Jika dimatikan, metode COD disembunyikan di halaman produk dan dinonaktifkan saat checkout produk ini.',
          defaultValue: true,
        }),
        content: fields.markdoc({ label: 'Detail & Spesifikasi Lengkap Produk', extension: 'md' }),
      },
    }),

    // 2. DOKUMEN ARTIKEL / BLOG
    blog: collection({
      label: 'Artikel & Gaya',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Judul Artikel' } }),
        description: fields.text({ label: 'Deskripsi Singkat', multiline: true }),
        pubDate: fields.date({ label: 'Tanggal Rilis (opsional)', validation: { isRequired: false } }),
        category: fields.select({
          label: 'Kategori',
          options: [
            { label: 'Panduan', value: 'Panduan' },
            { label: 'Gaya', value: 'Gaya' },
            { label: 'Tips', value: 'Tips' },
            { label: 'Info', value: 'Info' },
          ],
          defaultValue: 'Panduan',
        }),
        image: fields.image({
          label: 'Gambar Sampul',
          directory: 'public/images/uploads',
          publicPath: '/images/uploads',
        }),
        relatedProducts: fields.array(fields.text({ label: 'Slug Produk' }), {
          label: 'Produk yang dibahas',
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({ label: 'Isi Konten Artikel', extension: 'md' }),
      },
    }),

    // 3. DOKUMEN LAYANAN / JASA
    jasa: collection({
      label: 'Layanan Jasa',
      slugField: 'title',
      path: 'src/content/jasa/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Nama Layanan' } }),
        description: fields.text({ label: 'Deskripsi Singkat (SEO)', multiline: true }),
        serviceType: fields.text({ label: 'Jenis Layanan (serviceType)' }),
        price: fields.number({ label: 'Harga Mulai Dari (Rupiah)' }),
        whatsapp: fields.text({
          label: 'Nomor WhatsApp CTA (opsional)',
          description:
            'Format internasional tanpa tanda +, contoh: 6281234567890. Kosongkan untuk memakai nomor default toko.',
        }),
        image: fields.image({
          label: 'Gambar Layanan',
          directory: 'public/images/uploads',
          publicPath: '/images/uploads',
        }),
        features: fields.array(fields.text({ label: 'Poin Layanan' }), {
          label: 'Keunggulan / Fitur',
          itemLabel: (props) => props.value,
        }),
        relatedProducts: fields.array(fields.text({ label: 'Slug Produk' }), {
          label: 'Produk Terkait',
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({ label: 'Detail Layanan', extension: 'md' }),
      },
    }),
  },
});
