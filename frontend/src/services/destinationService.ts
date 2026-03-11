import { supabase } from '@/lib/supabase';
import type { Destination } from '@/types/database';

export const getDestinations = async (): Promise<Destination[]> => {
  try {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching destinations:', error);
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error('Error in getDestinations:', error);
    // Return mock data as fallback
    return [
      {
        id: 1,
        name: 'Masjid Istiqlal',
        description: 'Masjid terbesar di Asia Tenggara',
        location: 'Jakarta',
        category: 'Masjid',
        image_url: null,
        rating: 4.8,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 2,
        name: 'Kota Lama Semarang',
        description: 'Kawasan bersejarah dengan banyak gereja tua',
        location: 'Semarang',
        category: 'Historical',
        image_url: null,
        rating: 4.5,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
  }
};

export const getDestinationById = async (id: number): Promise<Destination | null> => {
  try {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching destination:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in getDestinationById:', error);
    return null;
  }
};

export const createDestination = async (destinationData: Omit<Destination, 'id' | 'created_at' | 'updated_at'>): Promise<Destination> => {
  try {
    const { data, error } = await supabase
      .from('destinations')
      .insert([destinationData])
      .select()
      .single();

    if (error) {
      console.error('Error creating destination:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in createDestination:', error);
    throw error;
  }
};

export const updateDestination = async (id: number, destinationData: Partial<Destination>): Promise<Destination> => {
  try {
    const { data, error } = await supabase
      .from('destinations')
      .update(destinationData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating destination:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in updateDestination:', error);
    throw error;
  }
};

export const deleteDestination = async (id: number): Promise<void> => {
  try {
    const { error } = await supabase
      .from('destinations')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting destination:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error in deleteDestination:', error);
    throw error;
  }
};