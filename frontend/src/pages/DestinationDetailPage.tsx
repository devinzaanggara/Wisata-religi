import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Phone } from "lucide-react";
import { Layout } from "@/components/layout";
import { PackageCard } from "@/components/package/PackageCard";
import { getDestinationBySlug, getRelatedPackages } from "@/lib/data";
import { getDestinationInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export default function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const destination = slug ? getDestinationBySlug(slug) : undefined;

  if (!destination) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold mb-4">
            Destinasi tidak ditemukan
          </h1>
          <Button asChild>
            <Link to="/destinasi">Kembali ke Daftar Destinasi</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const relatedPackages = getRelatedPackages(destination.relatedPackages);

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
            <Link to="/destinasi" className="hover:text-primary">
              Destinasi
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{destination.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-[40vh] md:h-[50vh]">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container">
            <Button asChild variant="ghost" size="sm" className="text-card mb-4 hover:bg-card/10">
              <Link to="/destinasi">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali
              </Link>
            </Button>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-card">
              {destination.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {destination.description}
            </p>

            <a
              href={getDestinationInquiryUrl(destination.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <Phone className="w-5 h-5" />
              Tanya Paket ke {destination.name}
            </a>
          </div>

          {/* Related Packages */}
          {relatedPackages.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Paket Wisata Terkait
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPackages.map((pkg) => (
                  <PackageCard key={pkg.id} package_={pkg} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}