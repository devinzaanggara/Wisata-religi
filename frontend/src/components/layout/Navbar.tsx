import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getGeneralInquiryUrl } from "@/lib/whatsapp";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Paket Wisata", href: "/paket" },
  { name: "Destinasi", href: "/destinasi" },
  { name: "Tentang Kami", href: "/tentang" },
  { name: "Testimoni", href: "/testimoni" },
  { name: "Kontak", href: "/kontak" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <nav className="container mx-auto px-4 md:px-6 flex items-center justify-between py-3 md:py-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 flex items-center gap-2 md:gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
            <span className="text-white font-display text-lg md:text-xl font-bold">W</span>
          </div>
          <div className="hidden sm:block">
            <div>
              <span className="font-display text-base md:text-lg font-bold text-gray-900">Wisata Religi</span>
              <span className="block text-xs md:text-sm text-gray-600 -mt-0.5 font-medium">Indonesia</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname === item.href
                  ? "text-emerald-600 bg-emerald-50"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA Button - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={getGeneralInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm md:text-base inline-flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 whitespace-nowrap"
          >
            <Phone className="w-4 h-4 md:w-5 md:h-5" />
            <span>Hubungi Kami</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden ml-2 hover:bg-gray-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6 text-gray-900" /> : <Menu className="h-6 w-6 text-gray-900" />}
        </Button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="container mx-auto px-4 md:px-6 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  location.pathname === item.href
                    ? "bg-emerald-50 text-emerald-600"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-200 mt-2">
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full text-sm inline-flex items-center justify-center gap-2 mt-2"
              >
                <Phone className="w-4 h-4" />
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
