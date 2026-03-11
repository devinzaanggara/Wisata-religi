import { supabase } from '@/lib/supabase';
import type { Company } from '@/types/database';

export const getCompany = async (): Promise<Company | null> => {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .single();

    if (error) {
      console.error('Error fetching company:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in getCompany:', error);
    // Return mock data as fallback
    return {
      id: 1,
      name: 'Wisata Religi Indonesia',
      description: 'Penyedia layanan wisata religi terpercaya dengan pengalaman lebih dari 10 tahun melayani jamaah dari seluruh Indonesia.',
      phone: '+6281234567890',
      email: 'info@wisatareligi.com',
      address: 'Jl. Sudirman No. 123, Jakarta Pusat',
      website: 'https://wisatareligi.com',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }
};

export const updateCompany = async (id: number, companyData: Partial<Company>): Promise<Company> => {
  try {
    const { data, error } = await supabase
      .from('companies')
      .update(companyData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating company:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error in updateCompany:', error);
    throw error;
  }
};