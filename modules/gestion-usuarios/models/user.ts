export interface User {
  id: string;
  nombre_completo: string;
  correo_institucional: string;
  correo_personal?: string;
  hashed_password: string;
  salt?: string;
  rol_id: number;
  nombre_emprendimiento?: string;
  contacto_telefono?: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  failed_login_attempts: number;
  locked_until?: string;
  two_fa_enabled: boolean;
  two_fa_secret?: string;
  last_login_at?: string;
}

export interface UserProfile {
  user_id: string;
  preferencias: any;
  filtros_dieta: any;
  notificaciones: any;
  updated_at: string;
}


export interface UserSession {
  id: string;
  user_id: string;
  device?: string;
  user_agent?: string;
  ip_address?: string;
  location_approx?: string;
  started_at: string;
  last_activity_at: string;
  closed_at?: string;
  is_active: boolean;
}

export interface UserRoleChange {
  id: number;
  user_id: string;
  rol_anterior?: number;
  rol_nuevo: number;
  motivo?: string;
  autorizado_por?: string;
  fecha: string;
}

export interface PasswordReset {
  id: string;
  user_id: string;
  token: string;
  requested_at: string;
  expires_at: string;
  used: boolean;
}
