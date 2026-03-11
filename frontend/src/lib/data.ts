// Static data for the travel website (will be replaced by database later)

export interface Package {
  id: string;
  slug: string;
  name: string;
  type: "open" | "private";
  location: string;
  duration: string;
  priceStart: number;
  description: string;
  itinerary: string[];
  facilities: string[];
  notIncluded: string[];
  image: string;
  gallery: string[];
  schedules?: {
    date: string;
    quota: number;
    status: "available" | "full" | "closed";
  }[];
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  relatedPackages: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  message: string;
  image?: string;
  packageName?: string;
}

// Sample Packages
export const packages: Package[] = [
  {
    id: "1",
    slug: "wisata-wali-5-jawa-timur",
    name: "Wisata Wali 5 Jawa Timur",
    type: "open",
    location: "Jawa Timur",
    duration: "3 Hari 2 Malam",
    priceStart: 1500000,
    description:
      "Perjalanan spiritual mengunjungi 5 makam Wali Songo di Jawa Timur. Nikmati pengalaman ziarah yang mendalam dengan bimbingan ustadz berpengalaman.",
    itinerary: [
      "Hari 1: Berkumpul di meeting point - Perjalanan ke Sunan Ampel Surabaya - Makan siang - Sunan Giri Gresik - Check-in hotel",
      "Hari 2: Sarapan - Sunan Bonang Tuban - Sunan Drajat Lamongan - Makan siang - Sunan Maulana Malik Ibrahim - Kembali ke hotel",
      "Hari 3: Sarapan - Waktu bebas oleh-oleh - Perjalanan pulang",
    ],
    facilities: [
      "Bus pariwisata AC",
      "Hotel bintang 3",
      "Makan 3x sehari",
      "Guide/Pembimbing",
      "Air mineral",
      "P3K",
      "Dokumentasi",
    ],
    notIncluded: [
      "Tiket pesawat",
      "Pengeluaran pribadi",
      "Tips guide & driver",
    ],
    image: "/placeholder.svg",
    gallery: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    schedules: [
      { date: "15 Februari 2025", quota: 10, status: "available" },
      { date: "22 Februari 2025", quota: 5, status: "available" },
      { date: "1 Maret 2025", quota: 0, status: "full" },
    ],
  },
  {
    id: "2",
    slug: "ziarah-wali-9-complete",
    name: "Ziarah Wali 9 Complete",
    type: "open",
    location: "Jawa Tengah & Jawa Timur",
    duration: "5 Hari 4 Malam",
    priceStart: 2800000,
    description:
      "Paket lengkap ziarah ke seluruh makam Wali Songo dari Jawa Tengah hingga Jawa Timur. Pengalaman spiritual yang tak terlupakan.",
    itinerary: [
      "Hari 1: Meeting point Jakarta - Perjalanan ke Cirebon - Sunan Gunung Jati - Check-in hotel",
      "Hari 2: Sunan Bonang - Sunan Drajat - Sunan Maulana Malik Ibrahim - Hotel Surabaya",
      "Hari 3: Sunan Ampel - Sunan Giri - Sunan Kalijaga - Hotel Semarang",
      "Hari 4: Sunan Kudus - Sunan Muria - Hotel Demak",
      "Hari 5: Masjid Agung Demak - Perjalanan pulang",
    ],
    facilities: [
      "Bus pariwisata AC",
      "Hotel bintang 3",
      "Makan 3x sehari",
      "Guide/Pembimbing berpengalaman",
      "Air mineral",
      "Snack",
      "P3K",
      "Dokumentasi",
      "Sertifikat ziarah",
    ],
    notIncluded: [
      "Tiket pesawat",
      "Pengeluaran pribadi",
      "Tips guide & driver",
      "Asuransi perjalanan",
    ],
    image: "/placeholder.svg",
    gallery: ["/placeholder.svg", "/placeholder.svg"],
    schedules: [
      { date: "10 Februari 2025", quota: 15, status: "available" },
      { date: "17 Februari 2025", quota: 8, status: "available" },
    ],
  },
  {
    id: "3",
    slug: "private-trip-masjid-bersejarah",
    name: "Private Trip Masjid Bersejarah Indonesia",
    type: "private",
    location: "Seluruh Indonesia",
    duration: "Custom",
    priceStart: 5000000,
    description:
      "Paket private trip khusus untuk rombongan yang ingin mengunjungi masjid-masjid bersejarah di Indonesia. Itinerary dapat disesuaikan dengan keinginan.",
    itinerary: [
      "Itinerary disesuaikan dengan request jamaah",
      "Pilihan destinasi: Masjid Istiqlal, Masjid Demak, Masjid Kudus, Masjid Menara Banten, dll",
      "Durasi dan rute fleksibel",
    ],
    facilities: [
      "Transportasi sesuai jumlah peserta",
      "Akomodasi hotel",
      "Makan sesuai paket",
      "Guide berpengalaman",
      "Itinerary custom",
    ],
    notIncluded: ["Tiket pesawat", "Pengeluaran pribadi"],
    image: "/placeholder.svg",
    gallery: ["/placeholder.svg"],
  },
  {
    id: "4",
    slug: "wisata-religi-aceh",
    name: "Wisata Religi Aceh - Serambi Mekah",
    type: "open",
    location: "Aceh",
    duration: "4 Hari 3 Malam",
    priceStart: 3500000,
    description:
      "Jelajahi Serambi Mekah dengan mengunjungi masjid-masjid megah dan situs bersejarah Islam di Aceh.",
    itinerary: [
      "Hari 1: Tiba di Banda Aceh - Masjid Raya Baiturrahman - Museum Tsunami - Hotel",
      "Hari 2: Makam Syiah Kuala - Makam Sultan Iskandar Muda - Pantai Lampuuk",
      "Hari 3: Sabang (opsional) atau City Tour Banda Aceh",
      "Hari 4: Oleh-oleh - Kembali",
    ],
    facilities: [
      "Tiket pesawat PP",
      "Hotel bintang 3",
      "Makan 3x sehari",
      "Transportasi AC",
      "Guide lokal",
    ],
    notIncluded: ["Pengeluaran pribadi", "Wisata tambahan"],
    image: "/placeholder.svg",
    gallery: ["/placeholder.svg", "/placeholder.svg"],
    schedules: [{ date: "20 Februari 2025", quota: 20, status: "available" }],
  },
  {
    id: "5",
    slug: "private-pesantren-tour",
    name: "Private Pesantren Tour",
    type: "private",
    location: "Jawa",
    duration: "Custom",
    priceStart: 3000000,
    description:
      "Kunjungan edukasi ke pesantren-pesantren ternama di Pulau Jawa. Cocok untuk sekolah, majelis taklim, atau keluarga.",
    itinerary: [
      "Pilihan pesantren: Gontor, Tebuireng, Lirboyo, Sidogiri, dll",
      "Program interaksi dengan santri",
      "Kajian dan diskusi dengan kyai",
      "Durasi dan pesantren sesuai request",
    ],
    facilities: [
      "Transportasi",
      "Koordinasi dengan pesantren",
      "Guide",
      "Dokumentasi",
    ],
    notIncluded: ["Akomodasi di pesantren", "Makan", "Sumbangan pesantren"],
    image: "/placeholder.svg",
    gallery: ["/placeholder.svg"],
  },
  {
    id: "6",
    slug: "wisata-religi-lombok",
    name: "Wisata Religi & Alam Lombok",
    type: "open",
    location: "Lombok, NTB",
    duration: "4 Hari 3 Malam",
    priceStart: 2900000,
    description:
      "Kombinasi wisata religi dan keindahan alam Lombok. Kunjungi Islamic Center NTB dan nikmati pantai-pantai indah.",
    itinerary: [
      "Hari 1: Bandara Lombok - Islamic Center NTB - Hotel",
      "Hari 2: Desa Sade - Pantai Kuta Lombok - Masjid Kuno Bayan",
      "Hari 3: Gili Trawangan - Snorkeling - Sunset",
      "Hari 4: Oleh-oleh - Kembali",
    ],
    facilities: [
      "Tiket pesawat PP",
      "Hotel bintang 3",
      "Makan sesuai program",
      "Transportasi AC",
      "Guide",
      "Tiket wisata",
    ],
    notIncluded: ["Pengeluaran pribadi", "Tip guide & driver"],
    image: "/placeholder.svg",
    gallery: ["/placeholder.svg", "/placeholder.svg"],
    schedules: [{ date: "8 Maret 2025", quota: 12, status: "available" }],
  },
];

// Sample Destinations
export const destinations: Destination[] = [
  {
    id: "1",
    slug: "makam-wali-songo",
    name: "Makam Wali Songo",
    description:
      "Ziarah ke sembilan makam Wali Songo yang tersebar di Pulau Jawa. Wali Songo adalah sembilan ulama penyebar Islam di tanah Jawa yang sangat dihormati.",
    image: "/placeholder.svg",
    relatedPackages: ["1", "2"],
  },
  {
    id: "2",
    slug: "masjid-bersejarah",
    name: "Masjid Bersejarah Indonesia",
    description:
      "Kunjungi masjid-masjid tertua dan bersejarah di Indonesia seperti Masjid Demak, Masjid Kudus, dan Masjid Agung Banten.",
    image: "/placeholder.svg",
    relatedPackages: ["3"],
  },
  {
    id: "3",
    slug: "serambi-mekah-aceh",
    name: "Serambi Mekah - Aceh",
    description:
      "Aceh dikenal sebagai Serambi Mekah, provinsi dengan sejarah Islam yang kaya dan Masjid Raya Baiturrahman yang megah.",
    image: "/placeholder.svg",
    relatedPackages: ["4"],
  },
  {
    id: "4",
    slug: "pesantren-jawa",
    name: "Pesantren Ternama Jawa",
    description:
      "Kunjungan edukatif ke pesantren-pesantren terkemuka seperti Gontor, Tebuireng, Lirboyo, dan Sidogiri.",
    image: "/placeholder.svg",
    relatedPackages: ["5"],
  },
  {
    id: "5",
    slug: "islamic-center-indonesia",
    name: "Islamic Center Indonesia",
    description:
      "Jelajahi Islamic Center modern dan megah di berbagai kota Indonesia termasuk NTB, Jakarta, dan Samarinda.",
    image: "/placeholder.svg",
    relatedPackages: ["6"],
  },
];

// Sample Testimonials
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ibu Hj. Siti Aminah",
    message:
      "Alhamdulillah perjalanan ziarah Wali 9 sangat berkesan. Pembimbing sangat sabar dan menjelaskan sejarah dengan baik. Terima kasih Wisata Religi Indonesia!",
    packageName: "Ziarah Wali 9 Complete",
  },
  {
    id: "2",
    name: "Ust. Ahmad Fauzi",
    message:
      "Kami dari Majelis Taklim sangat puas dengan pelayanan private trip. Semua kebutuhan jamaah terpenuhi dengan baik. Sangat direkomendasikan!",
    packageName: "Private Trip Masjid Bersejarah",
  },
  {
    id: "3",
    name: "Bapak H. Mahmud",
    message:
      "Sudah 3 kali menggunakan jasa travel ini untuk perjalanan keluarga. Selalu memuaskan dan amanah. InsyaAllah akan terus berlangganan.",
    packageName: "Wisata Wali 5 Jawa Timur",
  },
  {
    id: "4",
    name: "Kepala Sekolah MTs Al-Hikmah",
    message:
      "Study tour santri kami ke pesantren berjalan lancar. Koordinasi dengan tim sangat baik. Anak-anak mendapat banyak ilmu dan pengalaman berharga.",
    packageName: "Private Pesantren Tour",
  },
  {
    id: "5",
    name: "Ibu Nur Hasanah",
    message:
      "Perjalanan ke Aceh sangat menyentuh hati. Melihat langsung Masjid Baiturrahman dan Museum Tsunami memberikan pelajaran hidup yang berharga.",
    packageName: "Wisata Religi Aceh",
  },
];

// Company Info moved to @/types/company

// Helper functions
export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getPackagesByType(type: "open" | "private"): Package[] {
  return packages.filter((p) => p.type === type);
}

export function getRelatedPackages(packageIds: string[]): Package[] {
  return packages.filter((p) => packageIds.includes(p.id));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

