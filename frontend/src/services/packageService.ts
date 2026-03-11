import { supabase } from '@/lib/supabase';
import type { Package } from '@/types/database';

export const getPackages = async (): Promise<Package[]> => {
  try {
    const { data, error } = await supabase
      .from('packages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching packages:', error);
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error('Error in getPackages:', error);
    // Return mock data as fallback
    return [
      {
        id: 1,
        name: 'Paket Wisata Religi Jakarta',
        description: 'Explore religious sites in Jakarta with experienced guides',
        price: 1500000,
        duration_days: 3,
        duration_nights: 2,
        rating: 4.5,
        category: 'Regular',
        facilities: ['Transport', 'Hotel', 'Meals', 'Guide'],
        image_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 2,
        name: 'Paket Ziarah Bandung',
        description: 'Spiritual journey to Bandung\'s historical religious sites',
        price: 2000000,
        duration_days: 4,
        duration_nights: 3,
        rating: 4.8,
        category: 'Premium',
        facilities: ['Transport', 'Hotel 4*', 'Meals', 'Guide', 'Insurance'],
        image_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
  }
};

export const getPackageById = async (id: number): Promise<Package | null> => {
  try {
    const { data, error } = await supabase
      .from('packages')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching package:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in getPackageById:', error);
    return null;
  }
};

export const createPackage = async (packageData: Omit<Package, 'id' | 'created_at' | 'updated_at'>): Promise<Package> => {
  try {
    const { data, error } = await supabase
      .from('packages')
      .insert([packageData])
      .select()
      .single();

    if (error) {
      console.error('Error creating package:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in createPackage:', error);
    throw error;
  }
};

export const updatePackage = async (id: number, packageData: Partial<Package>): Promise<Package> => {
  try {
    const { data, error } = await supabase
      .from('packages')
      .update(packageData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating package:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in updatePackage:', error);
    throw error;
  }
};

export const deletePackage = async (id: number): Promise<void> => {
  try {
    const { error } = await supabase
      .from('packages')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting package:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error in deletePackage:', error);
    throw error;
  }
};