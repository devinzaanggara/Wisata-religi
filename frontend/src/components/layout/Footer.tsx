import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { getGeneralInquiryUrl } from "@/lib/whatsapp";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";

const footerLinks = {
  paket: [
    { name: "Open Trip", href: "/paket?type=open" },
    { name: "Private Trip", href: "/paket?type=private" },
    { name: "Semua Paket", href: "/paket" },
  ],
  destinasi: [
    { name: "Wali Songo", href: "/destinasi/makam-wali-songo" },
    { name: "Masjid Bersejarah", href: "/destinasi/masjid-bersejarah" },
    { name: "Pesantren", href: "/destinasi/pesantren-jawa" },
  ],
  info: [
    { name: "Tentang Kami", href: "/tentang" },
    { name: "Testimoni", href: "/testimoni" },
    { name: "Kontak", href: "/kontak" },
  ],
};

export function Footer() {
  const { info: companyInfo } = useCompanyInfo();

  return (
    <footer className="bg-emerald-900 text-white">
      {/* CTA Section */}
      <div className="bg-emerald-800">
        <div className="container py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-semibold mb-2">
                Siap Memulai Perjalanan Spiritual?
              </h3>
              <p className="text-emerald-100/80">
                Hubungi kami untuk konsultasi gratis dan penawaran terbaik
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp animate-pulse-glow"
              >
                <Phone className="w-5 h-5" />
                Konsultasi Sekarang
              </a>
              <p className="text-sm text-emerald-100/80">
                {companyInfo.whatsapp}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-yellow-400 font-display text-lg font-bold">
                  W
                </span>
              </div>
              <div>
                <span className="font-display text-lg font-semibold">
                  Wisata Religi
                </span>
                <span className="block text-xs text-emerald-200 -mt-1">
                  Indonesia
                </span>
              </div>
            </div>
            <p className="text-emerald-100/70 text-sm mb-4">
              {companyInfo.tagline}
            </p>
            <div className="space-y-2 text-sm text-emerald-100/70">
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-yellow-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{companyInfo.whatsapp}</span>
              </a>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {companyInfo.email}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {companyInfo.address}
              </p>
            </div>
          </div>

          {/* Links - Paket */}
          <div>
            <h4 className="font-semibold mb-4 text-yellow-400">Paket Wisata</h4>
            <ul className="space-y-2">
              {footerLinks.paket.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-emerald-100/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links - Destinasi */}
          <div>
            <h4 className="font-semibold mb-4 text-yellow-400">Destinasi</h4>
            <ul className="space-y-2">
              {footerLinks.destinasi.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-emerald-100/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links - Info */}
          <div>
            <h4 className="font-semibold mb-4 text-yellow-400">Informasi</h4>
            <ul className="space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-emerald-100/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-emerald-800">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-emerald-100/50">
            <p>
              © {new Date().getFullYear()} Wisata Religi Indonesia. Hak cipta
              dilindungi.
            </p>
            <p>Perjalanan Spiritual Penuh Berkah</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
