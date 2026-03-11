import { Phone, Target, Eye, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { getGeneralInquiryUrl } from "@/lib/whatsapp";

export default function AboutPage() {
  const { info: companyInfo } = useCompanyInfo();

  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Tentang Kami
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            {companyInfo.tagline}
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="text-center mb-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-display text-4xl font-bold">
                  W
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                {companyInfo.name}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {companyInfo.description}
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-card rounded-xl p-8 shadow-soft border border-border">
                <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  Visi
                </h3>
                <p className="text-muted-foreground">{companyInfo.vision}</p>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-soft border border-border">
                <div className="w-12 h-12 mb-4 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  Misi
                </h3>
                <ul className="space-y-2">
                  {companyInfo.mission.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Advantages */}
            <div className="mb-16">
              <h3 className="font-display text-2xl font-bold text-foreground text-center mb-8">
                Keunggulan Kami
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {companyInfo.advantages.map((advantage, index) => (
                  <div
                    key={index}
                    className="flex gap-4 p-6 bg-muted rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {advantage.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {advantage.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center bg-primary/5 rounded-2xl p-8 md:p-12">
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">
                Tertarik Berwisata Bersama Kami?
              </h3>
              <p className="text-muted-foreground mb-6">
                Hubungi kami untuk konsultasi dan penawaran terbaik
              </p>
              <a
                href={getGeneralInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <Phone className="w-5 h-5" />
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
