export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  experience: string;
  whatsapp: string;
  email: string;
  address: string;
  vision: string;
  mission: string[];
  advantages: {
    title: string;
    description: string;
  }[];
}

export const defaultCompanyInfo: CompanyInfo = {
  name: "Wisata Religi Indonesia",
  tagline: "Perjalanan Spiritual Penuh Berkah",
  description: "Travel wisata religi terpercaya untuk perjalanan spiritual ke destinasi-destinasi Islam di seluruh Indonesia. Melayani jamaah, majelis taklim, keluarga, sekolah, dan pesantren sejak 2015.",
  experience: "10+ tahun pengalaman",
  whatsapp: "6281234567890",
  email: "info@wisatareligiindonesia.com",
  address: "Jl. Masjid Raya No. 123, Jakarta Pusat",
  vision: "Menjadi travel wisata religi terdepan yang menghantarkan jamaah meraih perjalanan spiritual yang bermakna dan penuh berkah.",
  mission: [
    "Menyediakan paket wisata religi berkualitas dengan harga terjangkau",
    "Memberikan pelayanan terbaik dengan pembimbing berpengalaman",
    "Memastikan kenyamanan dan keamanan jamaah sepanjang perjalanan",
    "Menghadirkan pengalaman ziarah yang mendidik dan menginspirasi"
  ],
  advantages: [
    {
      title: "Pembimbing Berpengalaman",
      description: "Ustadz dan guide yang memahami sejarah dan adab ziarah"
    },
    {
      title: "Harga Transparan",
      description: "Tidak ada biaya tersembunyi, semua sudah termasuk dalam paket"
    },
    {
      title: "Fleksibel",
      description: "Tersedia paket Open Trip dan Private Trip sesuai kebutuhan"
    },
    {
      title: "Amanah & Terpercaya",
      description: "Lebih dari 10 tahun melayani ribuan jamaah dengan baik"
    }
  ]
};

export function getCompanyInfo(): CompanyInfo {
  try {
    const stored = localStorage.getItem("companyInfo");
    if (stored) {
      return JSON.parse(stored) as CompanyInfo;
    }
  } catch (e) {
    console.warn("Failed to parse stored company info", e);
  }
  return defaultCompanyInfo;
}

export function updateCompanyInfo(update: Partial<CompanyInfo>) {
  const current = getCompanyInfo();
  const merged = { ...current, ...update };
  try {
    localStorage.setItem("companyInfo", JSON.stringify(merged));
  } catch (e) {
    console.warn("Failed to save company info to localStorage", e);
  }
  return merged;
}
