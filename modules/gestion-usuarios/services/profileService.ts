import { supabase } from '../../../lib/supabase';
import { UserProfile } from '../models';

export class ProfileService {
  static async getProfile(user_id: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', user_id)
      .single();
    return { data, error };
  }

  static async getProfileByCorreo(correo_institucional: string) {
    console.log('Buscando usuario con correo_institucional:', correo_institucional);
    // Buscar el usuario por correo_institucional y obtener su perfil
    const userRes = await supabase
      .from('users')
      .select('id')
      .eq('correo_institucional', correo_institucional);
    console.log('Resultado Supabase:', userRes);
    if (userRes.error) return { data: null, error: userRes.error };
    if (!userRes.data || userRes.data.length === 0) {
      return { data: null, error: 'Usuario no encontrado' };
    }
    if (userRes.data.length > 1) {
      return { data: null, error: 'Error: Hay más de un usuario con este correo institucional. Contacta al administrador.' };
    }
    const user_id = userRes.data[0].id;
    return await ProfileService.getProfile(user_id);
  }

  static async updateProfileByCorreo(correo_institucional: string, profileData: Partial<UserProfile>) {
    console.log('Buscando usuario para actualizar con correo_institucional:', correo_institucional);
    const userRes = await supabase
      .from('users')
      .select('id')
      .eq('correo_institucional', correo_institucional);
    console.log('Resultado Supabase:', userRes);
    if (userRes.error) return { data: null, error: userRes.error };
    if (!userRes.data || userRes.data.length === 0) {
      return { data: null, error: 'Usuario no encontrado' };
    }
    if (userRes.data.length > 1) {
      return { data: null, error: 'Error: Hay más de un usuario con este correo institucional. Contacta al administrador.' };
    }
    const user_id = userRes.data[0].id;
    return await ProfileService.updateProfile(user_id, profileData);
  }

  static async updateProfile(user_id: string, profileData: Partial<UserProfile>) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(profileData)
      .eq('user_id', user_id)
      .select();
    return { data, error };
  }
}
