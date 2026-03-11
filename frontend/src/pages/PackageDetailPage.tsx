import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Check,
  ArrowLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { getPackageById } from "@/services/packageService";
import { getPackageInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { Package } from "@/types/database";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};

export default function PackageDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [package_, setPackage] = useState<Package | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackage = async () => {
      if (!id) {
        setError('Package ID tidak ditemukan');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getPackageById(parseInt(id));
        setPackage(data);
      } catch (err) {
        console.error('Error fetching package:', err);
        setError('Gagal memuat data paket');
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Memuat data paket...</p>
        </div>
      </Layout>
    );
  }

  if (error || !package_) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold mb-4">
            {error || 'Paket tidak ditemukan'}
          </h1>
          <Button asChild>
            <Link to="/paket">Kembali ke Daftar Paket</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted py-4">
        <div className="container">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Beranda
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/paket" className="hover:text-primary">
              Paket Wisata
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{package_.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div>
                <Button asChild variant="ghost" size="sm" className="mb-4">
                  <Link to="/paket">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Kembali
                  </Link>
                </Button>

                <Badge
                  className={cn(
                    "mb-3",
                    package_.type === "open"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  {package_.type || "regular"}
                </Badge>

                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {package_.title}
                </h1>

                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {package_.id}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    {package_.duration}
                  </span>
                </div>
              </div>  

              {/* Image */}
              <div className="w-full aspect-video rounded-xl overflow-hidden">
                {package_.image_url ? (
                  <img
                    src={package_.image_url}
                    alt={package_.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                    <MapPin className="h-16 w-16 text-white" />
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                  Deskripsi
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {package_.description || 'Paket wisata menarik dengan pengalaman tak terlupakan.'}
                </p>
              </div>

              <Separator />

              {/* Facilities */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Fasilitas
                </h2>
                {package_.facilities && package_.facilities.length > 0 ? (
                  <ul className="space-y-2">
                    {package_.facilities.map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-muted-foreground"
                      >
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">Fasilitas akan diinformasikan lebih lanjut</p>
                )}
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl p-6 shadow-lg border border-border sticky top-24">
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">Harga</p>
                  <p className="text-3xl font-bold text-primary">
                    {formatPrice(package_.price)}
                  </p>
                  <p className="text-sm text-muted-foreground">/ orang</p>
                </div>

                <Separator className="my-4" />

                {/* Rating */}
                <div className="mb-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={cn(
                            "w-5 h-5",
                            star <= Math.floor(((package_ as any).rating as number) ?? 4)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({((package_ as any).rating as number) ?? 4.0})
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={getPackageInquiryUrl(package_.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center text-base"
                >
                  <Phone className="w-5 h-5" />
                  Pesan via WhatsApp
                </a>

                <p className="text-xs text-muted-foreground text-center mt-3">
                  Hubungi kami untuk info lengkap dan reservasi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}