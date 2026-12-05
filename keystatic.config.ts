import { config, fields, collection } from '@keystatic/core';
import { SHIPPING_METHOD_OPTIONS, SHIPPING_METHODS } from './src/data/shipping';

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
        rating: fields.number({
          label: 'Rating Tampilan (0-5)',
          description: 'Hanya untuk tampilan di situs. Tidak dipakai di structured data Google.',
        }),
        ratingCount: fields.number({
          label: 'Jumlah Rating Tampilan',
          description:
            'Hanya untuk tampilan di situs. Bintang di Google dihitung dari "Ulasan Pelanggan" (harus ulasan asli).',
        }),
        sold: fields.number({ label: 'Jumlah Terjual' }),
        reviews: fields.array(
          fields.object({
            author: fields.text({ label: 'Nama Pengulas' }),
            rating: fields.integer({ label: 'Rating (1-5)' }),
            date: fields.text({ label: 'Tanggal (YYYY-MM-DD, opsional)' }),
            body: fields.text({ label: 'Isi Ulasan', multiline: true }),
          }),
          {
            label: 'Ulasan Pelanggan (asli)',
            description:
              'Hanya untuk ulasan ASLI dari pelanggan. Bintang & rating di Google dihitung dari daftar ini.',
            itemLabel: (props) => props.fields.author.value || 'Ulasan',
          }
        ),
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
            { label: 'Air / Minuman', value: 'Food, Beverages & Tobacco > Beverages' },
            { label: 'Makanan', value: 'Food, Beverages & Tobacco > Food Items' },
            { label: 'Makanan & Minuman lainnya', value: 'Food, Beverages & Tobacco' },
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
        shippingMethods: fields.multiselect({
          label: 'Metode Pengiriman',
          description:
            'Pilih jasa pengiriman yang tersedia untuk produk ini. COD diatur terpisah melalui checkbox COD di atas.',
          options: SHIPPING_METHOD_OPTIONS,
          defaultValue: SHIPPING_METHODS,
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

    // 👇 4. KOLEKSI BARU: HALAMAN LANDING PAGE (ROOT-LEVEL & SUPER SEO)
    pages: collection({
      label: 'Landing Pages',
      slugField: 'title',
      path: 'src/content/pages/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Judul Landing Page' } }),
        isLandingPage: fields.checkbox({
          label: 'Jadikan Landing Page (Sembunyikan Navbar/Footer)',
          description: 'Jika dicentang, halaman ini akan tampil kosongan tanpa navbar dan footer toko.',
          defaultValue: false,
        }),
        landingType: fields.select({
          label: 'Jenis konten schema',
          description:
            'Pilih layanan atau katalog produk. Kartu produk katalog tidak memakai Product rich result tanpa data harga/penawaran.',
          options: [
            { label: 'Layanan', value: 'service' },
            { label: 'Katalog produk', value: 'product' },
          ],
          defaultValue: 'service',
        }),
        businessProfile: fields.select({
          label: 'Profil bisnis schema',
          description:
            'Pilih profil yang benar-benar sesuai. Brand lain memakai schema Organization tanpa alamat bisnis yang belum diverifikasi.',
          options: [
            { label: 'Brand lain / belum ada profil terverifikasi', value: 'generic' },
            { label: 'Air Bersih Online Bandung | iBiru', value: 'ibiru' },
            { label: 'Toko Kaos Polos Bandung - TKP Bandung', value: 'kaosStore' },
            { label: 'Isi profil bisnis baru', value: 'custom' },
          ],
          defaultValue: 'generic',
        }),
        customBusinessProfile: fields.object(
          {
            type: fields.select({
              label: 'Jenis bisnis schema',
              options: [
                { label: 'Organization', value: 'Organization' },
                { label: 'LocalBusiness', value: 'LocalBusiness' },
                { label: 'ClothingStore', value: 'ClothingStore' },
              ],
              defaultValue: 'Organization',
            }),
            name: fields.text({ label: 'Nama bisnis', defaultValue: '' }),
            alternateName: fields.text({ label: 'Nama alternatif (opsional)', defaultValue: '' }),
            telephone: fields.text({
              label: 'Telepon bisnis (opsional)',
              description: 'Format internasional, misalnya +62-812-3456-7890.',
              defaultValue: '',
            }),
            sameAs: fields.array(fields.text({ label: 'URL profil bisnis' }), {
              label: 'Profil resmi (sameAs)',
              description: 'Masukkan tautan Google Maps atau profil resmi lain yang benar.',
            }),
            image: fields.image({
              label: 'Gambar bisnis (opsional jika OG image tersedia)',
              directory: 'public/images/uploads',
              publicPath: '/images/uploads',
              validation: { isRequired: false },
            }),
            priceRange: fields.text({
              label: 'Rentang harga bisnis',
              description: 'Isi keterangan harga yang benar; jangan mengarang nilai atau rentang.',
              defaultValue: '',
            }),
            address: fields.object({
              streetAddress: fields.text({ label: 'Alamat jalan', defaultValue: '' }),
              addressLocality: fields.text({ label: 'Kota/Kabupaten', defaultValue: '' }),
              addressRegion: fields.text({ label: 'Provinsi', defaultValue: '' }),
              postalCode: fields.text({ label: 'Kode pos', defaultValue: '' }),
              addressCountry: fields.text({ label: 'Kode negara', defaultValue: 'ID' }),
            }),
          },
          {
            label: 'Form profil bisnis baru',
            description:
              'Dipakai jika Profil bisnis schema di atas memilih "Isi profil bisnis baru". LocalBusiness/ClothingStore harus memiliki nama, gambar, rentang harga, dan alamat lengkap.',
          },
        ),
        landingWhatsapp: fields.text({
          label: 'Nomor WhatsApp Landing Page',
          description:
            'Gunakan format internasional hanya dengan angka, tanpa tanda + atau spasi. Nomor ini dipakai oleh semua tombol WhatsApp pada landing page.',
        }),

        // 👇 TAMBAHAN BARU: BRANDING HEADER LANDING PAGE (AMAN & OPSIONAL)
        brandLogo: fields.image({
          label: 'Logo Brand Landing Page (Header)',
          description: 'Kosongkan jika ingin tetap menggunakan logo default (/images/logo-mark.avif).',
          directory: 'public/images/uploads',
          publicPath: '/images/uploads',
        }),
        brandName: fields.text({
          label: 'Nama Brand Landing Page (Header)',
          description: 'Teks utama di sebelah logo header (contoh: iBiru).',
          defaultValue: '',
        }),
        brandTagline: fields.text({
          label: 'Tagline Brand Landing Page (Header)',
          description: 'Teks kecil di bawah nama brand (contoh: Air bersih Bandung).',
          defaultValue: '',
        }),
        // 👆 AKHIR TAMBAHAN BARU

        services: fields.array(
          fields.object({
            title: fields.text({ label: 'Judul Layanan' }),
            description: fields.text({ label: 'Deskripsi Layanan', multiline: true }),
            image: fields.image({
              label: 'Gambar Layanan',
              directory: 'public/images/uploads',
              publicPath: '/images/uploads',
            }),
            alt: fields.text({
              label: 'Teks Alternatif Gambar',
              description: 'Deskripsikan gambar secara singkat untuk aksesibilitas dan SEO gambar.',
            }),
            whatsappMessage: fields.text({
              label: 'Pesan WhatsApp',
              description: 'Pesan awal yang sudah terisi saat pengunjung menekan tombol layanan ini.',
              multiline: true,
            }),
          }),
          {
            label: 'Kartu Layanan Landing Page',
            description: 'Atur judul, deskripsi, gambar, dan pesan WhatsApp untuk setiap kartu layanan.',
            itemLabel: (props) => props.fields.title.value || 'Layanan baru',
          }
        ),
        seo: fields.object(
          {
            metaTitle: fields.text({
              label: 'Meta Title (disarankan sekitar 50-60 karakter)',
              description: 'Boleh lebih panjang; Google dapat memotong atau menulis ulang judul yang ditampilkan.'
            }),
            metaDescription: fields.text({
              label: 'Meta Description (disarankan sekitar 150-160 karakter)',
              description: 'Boleh lebih panjang; Google dapat memotong atau memilih cuplikan lain dari isi halaman.'
            }),
            openGraphImage: fields.image({
              label: 'OG Image (Gambar Share Sosmed)',
              directory: 'public/images/uploads',
              publicPath: '/images/uploads',
            })
          },
          {
            label: 'Optimasi Super SEO',
            description: 'Pengaturan Meta Tags khusus halaman ini untuk Google',
          }
        ),
        content: fields.markdoc({ label: 'Isi Konten Landing Page', extension: 'mdoc' }),
      },
    }),
  },
});
