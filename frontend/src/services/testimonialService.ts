import { supabase } from '@/lib/supabase';
import type { Testimonial } from '@/types/database';

export const getTestimonials = async (): Promise<Testimonial[]> => {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching testimonials:', error);
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error('Error in getTestimonials:', error);
    // Return mock data as fallback
    return [
      {
        id: 1,
        name: 'Ahmad Hidayat',
        content: 'Pelayanan sangat memuaskan, guide yang berpengalaman dan destinasi yang dikunjungi sangat berkesan.',
        rating: 5,
        image_url: null,
        package_id: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 2,
        name: 'Siti Nurhaliza',
        content: 'Perjalanan ziarah yang sangat berkesan, semua fasilitas terjamin dan pelayanan yang ramah.',
        rating: 4,
        image_url: null,
        package_id: 2,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
  }
};

export const getTestimonialById = async (id: number): Promise<Testimonial | null> => {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching testimonial:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in getTestimonialById:', error);
    return null;
  }
};

export const createTestimonial = async (testimonialData: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>): Promise<Testimonial> => {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .insert([testimonialData])
      .select()
      .single();

    if (error) {
      console.error('Error creating testimonial:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in createTestimonial:', error);
    throw error;
  }
};

export const updateTestimonial = async (id: number, testimonialData: Partial<Testimonial>): Promise<Testimonial> => {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .update(testimonialData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating testimonial:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in updateTestimonial:', error);
    throw error;
  }
};

export const deleteTestimonial = async (id: number): Promise<void> => {
  try {
    const { error } = await supabase
      .from('testimonials')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting testimonial:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error in deleteTestimonial:', error);
    throw error;
  }
};