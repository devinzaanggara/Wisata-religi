import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Layout } from "@/components/layout";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { getGeneralInquiryUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const { info: companyInfo } = useCompanyInfo();

  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Hubungi Kami
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Kami siap membantu Anda merencanakan perjalanan wisata religi yang
            bermakna
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* WhatsApp - Primary */}
              <div className="md:col-span-2 bg-primary/5 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                  <Phone className="w-8 h-8 text-[#25D366]" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  WhatsApp (Utama)
                </h2>
                <p className="text-muted-foreground mb-6">
                  Hubungi kami via WhatsApp untuk respon cepat dan konsultasi
                  gratis
                </p>
                <a
                  href={getGeneralInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-lg"
                >
                  <Phone className="w-5 h-5" />
                  Chat via WhatsApp
                </a>
              </div>

              {/* Email */}
              <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-primary hover:underline"
                >
                  {companyInfo.email}
                </a>
              </div>

              {/* Address */}
              <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Alamat</h3>
                <p className="text-muted-foreground">{companyInfo.address}</p>
              </div>

              {/* Operating Hours */}
              <div className="md:col-span-2 bg-card rounded-xl p-6 shadow-soft border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Jam Operasional
                    </h3>
                    <p className="text-muted-foreground">
                      Senin - Sabtu: 08:00 - 17:00 WIB | WhatsApp: 24 Jam
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map (Optional placeholder) */}
            <div className="mt-8">
              <div className="aspect-[16/9] bg-muted rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Google Maps</p>
                  <p className="text-sm text-muted-foreground">
                    (Akan ditambahkan)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
