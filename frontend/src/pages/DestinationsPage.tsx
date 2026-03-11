import { Layout } from "@/components/layout";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { destinations } from "@/lib/data";

export default function DestinationsPage() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Destinasi Religi
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Jelajahi berbagai destinasi wisata religi di Indonesia yang kaya akan 
            sejarah dan nilai spiritual
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}