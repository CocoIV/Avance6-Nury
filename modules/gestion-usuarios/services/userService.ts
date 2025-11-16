import { supabase } from '../../../lib/supabase';
import { User, UserProfile } from '../models';

export class UserService {
  // Registro de usuario
  static async register(userData: Partial<User>) {
    // Validar datos aquí si es necesario
    const { data, error } = await supabase.from('users').insert([userData]).select();
    return { data, error };
  }

  // Login de usuario
  static async login(correo_institucional: string, password: string) {
    // Buscar usuario por correo y contraseña
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('correo_institucional', correo_institucional)
      .eq('hashed_password', password);
    if (error) return { data: null, error };
    if (!data || data.length === 0) return { data: null, error: null };
    return { data: data[0], error: null };
  }

  // Obtener perfil de usuario
  static async getProfile(user_id: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', user_id)
      .single();
    return { data, error };
  }

  // Actualizar perfil de usuario
  static async updateProfile(user_id: string, profileData: Partial<UserProfile>) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(profileData)
      .eq('user_id', user_id)
      .select();
    return { data, error };
  }

  // Listar sesiones activas
  static async getSessions(user_id: string) {
    const { data, error } = await supabase
      .from('user_sessions')
      .select('*')
      .eq('user_id', user_id);
    return { data, error };
  }

  // Cerrar sesión
  static async closeSession(session_id: string) {
    const { data, error } = await supabase
      .from('user_sessions')
      .update({ is_active: false, closed_at: new Date().toISOString() })
      .eq('id', session_id)
      .select();
    return { data, error };
  }

  // Recuperar contraseña
  static async requestPasswordReset(correo_institucional: string) {
    // Lógica para generar token y enviar correo
    // Aquí solo ejemplo de inserción
    const { data, error } = await supabase
      .from('password_resets')
      .insert([{ user_id: correo_institucional, token: 'GENERATED_TOKEN', requested_at: new Date().toISOString(), expires_at: new Date(Date.now() + 24*60*60*1000).toISOString(), used: false }])
      .select();
    return { data, error };
  }

  // Cambiar rol de usuario
  static async changeUserRole(user_id: string, nuevo_rol: number, motivo?: string, autorizado_por?: string) {
    const { data, error } = await supabase
      .from('user_role_changes')
      .insert([{ user_id, rol_nuevo: nuevo_rol, motivo, autorizado_por, fecha: new Date().toISOString() }])
      .select();
    return { data, error };
  }
}
