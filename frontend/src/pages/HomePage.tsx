import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Users, Clock, Star, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/Footer";
import { PackageCard } from "@/components/package/PackageCard";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { TestimonialCard } from "@/components/testimonial/TestimonialCard";
import { packages, destinations, testimonials } from "@/lib/data";
import { getGeneralInquiryUrl } from "@/lib/whatsapp";
import { useState } from "react";

const advantages = [
  {
    icon: Shield,
    title: "Amanah & Terpercaya",
    description: "Lebih dari 10 tahun pengalaman melayani ribuan jamaah dengan pelayanan terbaik",
  },
  {
    icon: Users,
    title: "Pembimbing Berpengalaman",
    description: "Ustadz dan guide yang memahami sejarah serta adab ziarah dengan baik",
  },
  {
    icon: Clock,
    title: "Fleksibel",
    description: "Open Trip maupun Private Trip tersedia sesuai kebutuhan jamaah",
  },
  {
    icon: Star,
    title: "Harga Transparan",
    description: "Tidak ada biaya tersembunyi, semua sudah termasuk dalam paket",
  },
];

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const featuredPackages = packages.slice(0, 3);
  const featuredDestinations = destinations.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <>
      {/* Hero Section - Full Width dengan styling seperti gambar referensi */}
      <section className="relative min-h-screen overflow-hidden" style={{
        background: 'linear-gradient(135deg, #1a6b4a 0%, #2d8659 100%)',
      }}>
        {/* Background Decorative Elements */}
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
            borderRadius: '50%',
            transform: 'translate(100px, 100px)'
          }}
        />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] opacity-10 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
            borderRadius: '50%',
            transform: 'translate(-150px, -150px)'
          }}
        />

        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 lg:px-16 py-6">
          <div className="max-w-[1400px] mx-auto flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-2xl font-black text-[#1a6b4a]">W</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight">Wisata Religi</span>
                <span className="text-white/85 text-sm leading-tight">Indonesia</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-10">
              <Link to="/" className="text-white font-medium hover:opacity-80 transition-opacity">Beranda</Link>
              <Link to="/paket" className="text-white font-medium hover:opacity-80 transition-opacity">Paket Wisata</Link>
              <Link to="/destinasi" className="text-white font-medium hover:opacity-80 transition-opacity">Destinasi</Link>
              <Link to="/tentang" className="text-white font-medium hover:opacity-80 transition-opacity">Tentang Kami</Link>
              <Link to="/testimoni" className="text-white font-medium hover:opacity-80 transition-opacity">Testimoni</Link>
              <Link to="/kontak" className="text-white font-medium hover:opacity-80 transition-opacity">Kontak</Link>
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white px-7 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-6 pb-4 space-y-4 px-6">
              <Link to="/" className="block text-white font-medium hover:opacity-80 transition-opacity">Beranda</Link>
              <Link to="/paket" className="block text-white font-medium hover:opacity-80 transition-opacity">Paket Wisata</Link>
              <Link to="/destinasi" className="block text-white font-medium hover:opacity-80 transition-opacity">Destinasi</Link>
              <Link to="/tentang" className="block text-white font-medium hover:opacity-80 transition-opacity">Tentang Kami</Link>
              <Link to="/testimoni" className="block text-white font-medium hover:opacity-80 transition-opacity">Testimoni</Link>
              <Link to="/kontak" className="block text-white font-medium hover:opacity-80 transition-opacity">Kontak</Link>
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#22c55e] text-white px-6 py-3 rounded-full font-semibold"
              >
                <Phone className="w-4 h-4" />
                Hubungi Kami
              </a>
            </div>
          )}
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 px-6 md:px-12 lg:px-16 flex items-center min-h-screen pt-32 pb-20">
          <div className="max-w-[1400px] mx-auto w-full">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-6 py-3 rounded-full text-white font-medium mb-10 border border-white/20"
              style={{
                animation: 'fadeInUp 0.8s ease-out 0.1s forwards',
                opacity: 0
              }}
            >
              ✨ Perjalanan Spiritual Penuh Berkah
            </div>
            
            {/* Main Heading */}
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-black text-white leading-[1.1] mb-2"
              style={{
                fontFamily: '"Playfair Display", serif',
                letterSpacing: '-0.02em',
                animation: 'fadeInUp 0.8s ease-out 0.2s forwards',
                opacity: 0
              }}
            >
              Wisata Religi
            </h1>
            
            <h2 className="font-serif text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-black leading-[1.1] mb-8"
              style={{
                fontFamily: '"Playfair Display", serif',
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.02em',
                animation: 'fadeInUp 0.8s ease-out 0.3s forwards',
                opacity: 0
              }}
            >
              Seluruh Indonesia
            </h2>
            
            <p className="text-xl md:text-2xl text-white/95 max-w-3xl leading-relaxed mb-12"
              style={{
                animation: 'fadeInUp 0.8s ease-out 0.4s forwards',
                opacity: 0
              }}
            >
              Nikmati perjalanan ziarah yang bermakna ke destinasi-destinasi Islam terbaik. 
              Cocok untuk jamaah, majelis taklim, keluarga, dan sekolah.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-5 mb-20"
              style={{
                animation: 'fadeInUp 0.8s ease-out 0.5s forwards',
                opacity: 0
              }}
            >
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#22c55e] hover:bg-[#16a34a] text-white px-9 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <Phone className="w-5 h-5" />
                Konsultasi Gratis
              </a>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-lg px-9 py-4 rounded-full backdrop-blur-sm transition-all hover:-translate-y-1"
              >
                <Link to="/paket" className="inline-flex items-center gap-3">
                  Lihat Paket
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-12 md:gap-20 lg:gap-24"
              style={{
                animation: 'fadeInUp 0.8s ease-out 0.6s forwards',
                opacity: 0
              }}
            >
              <div>
                <p className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-2"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  10+
                </p>
                <p className="text-lg md:text-xl text-white/90 font-medium">Tahun Pengalaman</p>
              </div>
              <div>
                <p className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-2"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  5000+
                </p>
                <p className="text-lg md:text-xl text-white/90 font-medium">Jamaah Terlayani</p>
              </div>  
              <div>
                <p className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-2"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  50+
                </p>
                <p className="text-lg md:text-xl text-white/90 font-medium">Destinasi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add keyframes animation */}
        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>

      {/* Advantages Section */}
      <section className="section-padding bg-muted islamic-pattern">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami berkomitmen memberikan pengalaman wisata religi terbaik dengan pelayanan yang amanah
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center shadow-soft border border-border card-hover"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="section-padding">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Paket Unggulan
              </h2>
              <p className="text-muted-foreground">
                Pilihan paket wisata religi terbaik untuk perjalanan spiritual Anda
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/paket">
                Lihat Semua Paket
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} package_={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding bg-muted">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Destinasi Religi Populer
              </h2>
              <p className="text-muted-foreground">
                Jelajahi tempat-tempat suci dan bersejarah di Indonesia
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/destinasi">
                Lihat Semua Destinasi
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Testimoni Jamaah
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Cerita dan pengalaman dari jamaah yang telah berwisata bersama kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link to="/testimoni">
                Lihat Semua Testimoni
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Siap Memulai Perjalanan Spiritual?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik 
            untuk perjalanan wisata religi Anda
          </p>
          <a
            href={getGeneralInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-lg animate-pulse-glow"
          >
            <Phone className="w-5 h-5" />
            Hubungi via WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}