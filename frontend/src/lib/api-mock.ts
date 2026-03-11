import type { 
  Package, 
  Destination, 
  Testimonial,
  CreatePackageInput,
  UpdatePackageInput,
  CreateDestinationInput,
  UpdateDestinationInput,
  CreateTestimonialInput,
  UpdateTestimonialInput
} from '@/types/database';
import { mockPackages, mockDestinations, mockTestimonials } from './mock-data';

// ==================== PACKAGES ====================

export async function getPackages(): Promise<Package[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockPackages;
}

export async function getPackage(slug: string): Promise<Package | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockPackages.find(pkg => pkg.slug === slug) || null;
}

export async function createPackage(packageData: CreatePackageInput): Promise<Package> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newPackage: Package = {
    id: Date.now().toString(),
    ...packageData,
    description: packageData.description || null,
    destination_ids: packageData.destination_ids || null,
    image_url: packageData.image_url || null,
    facilities: packageData.facilities || null,
    itinerary: packageData.itinerary || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mockPackages.push(newPackage);
  return newPackage;
}

export async function updatePackage(id: string, packageData: UpdatePackageInput): Promise<Package> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const index = mockPackages.findIndex(pkg => pkg.id === id);
  if (index === -1) throw new Error('Package not found');
  
  mockPackages[index] = {
    ...mockPackages[index],
    ...packageData,
    updated_at: new Date().toISOString(),
  };
  return mockPackages[index];
}

export async function deletePackage(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockPackages.findIndex(pkg => pkg.id === id);
  if (index === -1) throw new Error('Package not found');
  mockPackages.splice(index, 1);
}

// ==================== DESTINATIONS ====================

export async function getDestinations(): Promise<Destination[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockDestinations;
}

export async function getDestination(slug: string): Promise<Destination | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockDestinations.find(dest => dest.slug === slug) || null;
}

export async function createDestination(destinationData: CreateDestinationInput): Promise<Destination> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newDestination: Destination = {
    id: Date.now().toString(),
    ...destinationData,
    description: destinationData.description || null,
    image_url: destinationData.image_url || null,
    category: destinationData.category || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mockDestinations.push(newDestination);
  return newDestination;
}

export async function updateDestination(id: string, destinationData: UpdateDestinationInput): Promise<Destination> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const index = mockDestinations.findIndex(dest => dest.id === id);
  if (index === -1) throw new Error('Destination not found');
  
  mockDestinations[index] = {
    ...mockDestinations[index],
    ...destinationData,
    updated_at: new Date().toISOString(),
  };
  return mockDestinations[index];
}

export async function deleteDestination(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockDestinations.findIndex(dest => dest.id === id);
  if (index === -1) throw new Error('Destination not found');
  mockDestinations.splice(index, 1);
}

// ==================== TESTIMONIALS ====================

export async function getTestimonials(): Promise<Testimonial[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockTestimonials;
}

export async function createTestimonial(testimonialData: CreateTestimonialInput): Promise<Testimonial> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newTestimonial: Testimonial = {
    id: Date.now().toString(),
    name: testimonialData.name,
    role: testimonialData.role || null,
    content: testimonialData.content,
    rating: testimonialData.rating || 5,
    image_url: testimonialData.image_url || null,
    package_id: testimonialData.package_id || null,
    created_at: new Date().toISOString(),
  };
  mockTestimonials.push(newTestimonial);
  return newTestimonial;
}

export async function updateTestimonial(id: string, testimonialData: UpdateTestimonialInput): Promise<Testimonial> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const index = mockTestimonials.findIndex(test => test.id === id);
  if (index === -1) throw new Error('Testimonial not found');
  
  mockTestimonials[index] = {
    ...mockTestimonials[index],
    ...testimonialData,
  };
  return mockTestimonials[index];
}

export async function deleteTestimonial(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockTestimonials.findIndex(test => test.id === id);
  if (index === -1) throw new Error('Testimonial not found');
  mockTestimonials.splice(index, 1);
}
