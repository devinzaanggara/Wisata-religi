import { supabase } from './supabase';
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

// ==================== PACKAGES ====================

export async function getPackages(): Promise<Package[]> {
  const { data, error } = await supabase
    .from('packages')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
}

export async function getPackage(slug: string): Promise<Package | null> {
  const { data, error } = await supabase
    .from('packages')
    .select('*')
    .eq('slug', slug)
    .single();
  
  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw error;
  }
  return data;
}

export async function createPackage(packageData: CreatePackageInput): Promise<Package> {
  const { data, error } = await supabase
    .from('packages')
    .insert([ packageData ])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updatePackage(id: string, packageData: UpdatePackageInput): Promise<Package> {
  const { data, error } = await supabase
    .from('packages')
    .update(packageData)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function deletePackage(id: string): Promise<void> {
  const { error } = await supabase
    .from('packages')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

// ==================== DESTINATIONS ====================

export async function getDestinations(): Promise<Destination[]> {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .order('created_at', { ascending: false});
  
  if (error) throw error;
  return data || [];
}

export async function getDestination(slug: string): Promise<Destination | null> {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .eq('slug', slug)
    .single();
  
  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

export async function createDestination(destinationData: CreateDestinationInput): Promise<Destination> {
  const { data, error } = await supabase
    .from('destinations')
    .insert([{
      ...destinationData,
      updated_at: new Date().toISOString()
    }])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateDestination(id: string, destinationData: UpdateDestinationInput): Promise<Destination> {
  const { data, error } = await supabase
    .from('destinations')
    .update({
      ...destinationData,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function deleteDestination(id: string): Promise<void> {
  const { error } = await supabase
    .from('destinations')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}

// ==================== TESTIMONIALS ====================

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
}

export async function createTestimonial(testimonialData: CreateTestimonialInput): Promise<Testimonial> {
  const { data, error } = await supabase
    .from('testimonials')
    .insert([testimonialData])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateTestimonial(id: string, testimonialData: UpdateTestimonialInput): Promise<Testimonial> {
  const { data, error } = await supabase
    .from('testimonials')
    .update(testimonialData)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function deleteTestimonial(id: string): Promise<void> {
  const { error } = await supabase
    .from('testimonials')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
}