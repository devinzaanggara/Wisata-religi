import { Layout } from "@/components/layout";
import { TestimonialCard } from "@/components/testimonial/TestimonialCard";
import { testimonials } from "@/lib/data";

export default function TestimonialsPage() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Testimoni Jamaah
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Cerita dan pengalaman dari jamaah yang telah berwisata religi bersama kami
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}