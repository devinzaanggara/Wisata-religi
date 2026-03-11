import type { Package, Destination, Testimonial } from '@/types/database';

// Mock data untuk development
export const mockPackages: Package[] = [
  {
    id: '1',
    title: 'Ziarah Wali Songo Jawa Tengah',
    slug: 'ziarah-wali-songo-jawa-tengah',
    description: 'Perjalanan spiritual ke makam Wali Songo di Jawa Tengah',
    price: 850000,
    duration: '3 Hari 2 Malam',
    destination_ids: ['1', '2'],
    type: 'open',
    image_url: '/images/packages/wali-songo.jpg',
    facilities: ['Bus AC', 'Hotel Bintang 3', 'Makan 3x', 'Guide Profesional'],
    itinerary: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Ziarah Kota Suci Jakarta',
    slug: 'ziarah-kota-suci-jakarta',
    description: 'Kunjungan ke tempat-tempat bersejarah di Jakarta',
    price: 650000,
    duration: '1 Hari',
    destination_ids: ['3'],
    type: 'private',
    image_url: '/images/packages/jakarta.jpg',
    facilities: ['Transport AC', 'Makan 1x', 'Guide'],
    itinerary: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const mockDestinations: Destination[] = [
  {
    id: '1',
    name: 'Masjid Agung Demak',
    slug: 'masjid-agung-demak',
    description: 'Masjid bersejarah peninggalan Kesultanan Demak',
    location: 'Demak',
    province: 'Jawa Tengah',
    image_url: '/images/destinations/masjid-demak.jpg',
    category: 'Masjid',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmad Fauzi',
    role: 'Ketua Majelis Taklim',
    content: 'Perjalanan yang sangat berkesan dan penuh nilai spiritual',
    rating: 5,
    image_url: '/images/testimonials/ahmad.jpg',
    package_id: '1',
    created_at: new Date().toISOString(),
  },
];
