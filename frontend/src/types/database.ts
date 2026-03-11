export type PackageType = 'open' | 'private';

export interface Package {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  duration: string;
  destination_ids: string[] | null;
  type: PackageType;
  image_url: string | null;
  facilities: string[] | null;
  itinerary: any | null;
  created_at: string;
  updated_at: string;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string;
  province: string;
  image_url: string | null;
  category: string | null;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  content: string;
  rating: number;
  image_url: string | null;
  package_id: string | null;
  created_at: string;
}

export interface CreatePackageInput {
  title: string;
  slug: string;
  description?: string;
  price: number;
  duration: string;
  destination_ids?: string[];
  type: PackageType;
  image_url?: string;
  facilities?: string[];
  itinerary?: any;
}

export interface UpdatePackageInput extends Partial<CreatePackageInput> {}

export interface CreateDestinationInput {
  name: string;
  slug: string;
  description?: string;
  location: string;
  province: string;
  image_url?: string;
  category?: string;
}

export interface UpdateDestinationInput extends Partial<CreateDestinationInput> {}

export interface CreateTestimonialInput {
  name: string;
  role?: string;
  content: string;
  rating?: number;
  image_url?: string;
  package_id?: string;
}

export interface UpdateTestimonialInput extends Partial<CreateTestimonialInput> {}