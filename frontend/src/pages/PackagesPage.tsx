import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Layout } from '@/components/layout';
import { CalendarDays, MapPin, Star, Loader2 } from 'lucide-react';
import { getPackages } from '@/services/packageService';
import type { Package } from '@/types/database';

const PackagesPage = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const data = await getPackages();
        setPackages(data);
      } catch (err) {
        console.error('Error fetching packages:', err);
        setError('Gagal memuat data paket wisata');
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) {
    return (
      <Layout>
        <section className="w-full bg-card">
          <div className="py-16 md:py-20 lg:py-24">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 flex justify-center items-center min-h-screen">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
                <p className="text-gray-600">Memuat paket...</p>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <section className="w-full bg-card">
          <div className="py-16 md:py-20 lg:py-24">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
              <div className="text-center text-destructive">
                <p>{error}</p>
                <Button 
                  onClick={() => window.location.reload()} 
                  className="mt-4"
                  variant="outline"
                >
                  Coba Lagi
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <section className="w-full bg-primary">
        <div className="py-16 md:py-20 lg:py-24">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Paket Wisata Religi
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Pilihan paket wisata religi terbaik untuk perjalanan spiritual Anda bersama keluarga dan jamaah
            </p>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="w-full bg-card">
        <div className="py-16 md:py-20 lg:py-24">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            {/* Filter Section */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Button variant="outline" className="rounded-full">
                Semua Paket
              </Button>
              <Button variant="outline" className="rounded-full">
                Popular
              </Button>
              <Button variant="outline" className="rounded-full">
                Hemat
              </Button>
              <Button variant="outline" className="rounded-full">
                Luxury
              </Button>
            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {packages.map((pkg) => (
              <Card 
                key={pkg.id} 
                className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border bg-card"
              >
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  {pkg.image_url ? (
                    <img
                      src={pkg.image_url ?? undefined}
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                      <MapPin className="h-12 w-12 text-white" />
                    </div>
                  )}
                  <Badge className="absolute top-3 right-3 bg-white text-blue-600 hover:bg-white">
                    {pkg.type || 'regular'}
                  </Badge>
                </div>

                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-bold text-gray-900">
                        {pkg.title}
                      </CardTitle>
                      <CardDescription className="mt-2 line-clamp-2">
                        {pkg.description || 'Paket wisata menarik dengan pengalaman tak terlupakan'}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    {/* Duration */}
                    <div className="flex items-center text-gray-600">
                      <CalendarDays className="h-4 w-4 mr-2" />
                      <span>{pkg.duration || '-'}</span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= Math.floor(((pkg as any).rating as number) ?? 4)
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        ({((pkg as any).rating as number) ?? 4.0})
                      </span>
                    </div>

                    {/* Facilities */}
                    {pkg.facilities && (
                      <div className="flex flex-wrap gap-2">
                        {pkg.facilities.slice(0, 3).map((facility, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {facility}
                          </Badge>
                        ))}
                        {pkg.facilities.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{pkg.facilities.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="flex justify-between items-center border-t pt-6">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">
                      Rp {pkg.price.toLocaleString('id-ID')}
                    </p>
                    <p className="text-sm text-gray-500">per orang</p>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Pesan Sekarang
                  </Button>
                </CardFooter>
              </Card>
              ))}
            </div>

            {/* Empty State */}
            {packages.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <MapPin className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Belum ada paket tersedia
                </h3>
                <p className="text-gray-500">
                  Paket wisata sedang dalam persiapan. Silakan coba lagi nanti.
                </p>
              </div>
            )}

            {/* Call to Action */}
            <div className="mt-16 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Butuh Paket Khusus?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Tim kami siap membantu merancang paket wisata khusus sesuai kebutuhan
                dan anggaran Anda.
              </p>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Konsultasi Gratis
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PackagesPage;