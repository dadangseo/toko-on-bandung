import { absoluteUrl } from './site';

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question:
      'Apakah onlinebandung.com menyediakan mesin jahit industri baru dan bekas (second) untuk konveksi?',
    answer:
      'Kami menyediakan opsi mesin jahit industri baru (gress) maupun mesin jahit bekas berkualitas siap pakai. Setiap pembelian alat industri jahit di onlinebandung.com sudah melalui proses quality control ketat, penyetelan presisi oleh teknisi, serta dilengkapi dengan garansi toko demi kelancaran produksi konveksi Anda.',
  },
  {
    question:
      'Bagaimana ketersediaan jasa servis dan (sparepart) alat jahit konveksi di onlinebandung.com?',
    answer:
      'Kami berkomitmen menjadi solusi satu pintu dengan menyediakan jasa servis mesin jahit dan mencarikan suku cadangnya. Mulai dari jarum berbagai ukuran, sekoci, roda gigi, hingga dinamo servo hemat energi untuk berbagai merek mesin jahit konveksi kaos populer seperti Juki, Jack, Siruba, Typical, Yamata, dll.',
  },
  {
    question:
      'Bagaimana cara memesan jasa pembuatan baju secara online jika posisi saya di luar Bandung?',
    answer: `Anda tidak perlu datang ke workshop kami di Bandung. Seluruh proses jasa pembuatan baju online dapat dilakukan secara digital:
1. Konsultasi Desain & Bahan: Melalui WhatsApp.
2. Pembuatan Sampel (Sample Product) dengan harga SDK berlaku: Kami membuat dan mengirimkan 1 baju sampel ke alamat Anda untuk disetujui.
3. Produksi Massal & Pengiriman: Setelah sampel cocok, kami memulai produksi massal dan mengirimkannya menggunakan kargo domestik terpercaya ke seluruh Indonesia.`,
  },
  {
    question:
      'Apakah onlinebandung.com menerima maklon baju untuk brand fashion baru?',
    answer:
      'Ya, kami menerima jasa maklon baju dan hijab secara penuh, mulai dari pemotongan bahan (cutting), proses jahit konveksi, sablon/bordir, hingga proses finishing (packaging). Ini adalah solusi tepat bagi Anda yang ingin membangun brand fashion sendiri tanpa harus memiliki pabrik konveksi.',
  },
  {
    question: 'Berapa minimal order (MOQ) untuk pemesanan custom kaos sablon?',
    answer:
      'Untuk custom kaos sablon manual, minimal pemesanan adalah 12 pcs (1 lusin) per desain guna mengoptimalkan biaya produksi film sablon Anda. Atau, untuk lusinan tanpa batasan warna, kami menyediakan opsi Sablon DTF (Direct to Film) berkualitas tinggi dengan proses pengerjaan yang lebih cepat.',
  },
  {
    question: 'Apa saja pilihan bahan kaos polos yang tersedia di onlinebandung.com?',
    answer:
      'Produk kaos polos kami menggunakan bahan (Grade B biasa) dan (Grade A+ premium distro), utamanya Cotton Combed 30s, 24s yang 100% katun murni, adem, dan menyerap keringat. Tersedia puluhan varia warna populer dengan potongan jahitan rantai rapi yang siap digunakan untuk kebutuhan harian maupun siap sablon. Dan bisa pre order (custom jahitan, jenis bahan, atau pesan menggunakan size chart punya anda sendiri.)',
  },
];

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${absoluteUrl('/faq')}#faq`,
  url: absoluteUrl('/faq'),
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};
