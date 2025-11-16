import { AuditService } from '../services/auditService';
import { ProfileService } from '../services/profileService';
import { RoleService } from '../services/roleService';
import { UserService } from '../services/userService';

// Aquí se puede agregar lógica adicional, validaciones, flujos de negocio, etc.
export class UserLogic {
  static async registerUser(userData: any) {
    // Validaciones previas
    // Ejemplo: validar correo, longitud de contraseña, etc.
    if (!userData.correo_institucional || !userData.hashed_password) {
      return { error: 'Correo y contraseña son requeridos.' };
    }
    if (userData.hashed_password.length < 8) {
      return { error: 'La contraseña debe tener al menos 8 caracteres.' };
    }
    // Validar unicidad de correo
    const existing = await UserService.login(userData.correo_institucional, userData.hashed_password);
    if (existing.data) {
      return { error: 'El correo ya está registrado.' };
    }
    // Registrar usuario
    return await UserService.register(userData);
  }

  static async loginUser(correo_institucional: string, password: string) {
    // Aquí se puede agregar lógica de bloqueo, 2FA, etc.
    return await UserService.login(correo_institucional, password);
  }

  static async getUserProfile(user_id: string) {
    return await ProfileService.getProfile(user_id);
  }

  static async updateUserProfile(user_id: string, profileData: any) {
    return await ProfileService.updateProfile(user_id, profileData);
  }

  static async getUserProfileByCorreo(correo_institucional: string) {
    return await ProfileService.getProfileByCorreo(correo_institucional);
  }

  static async updateUserProfileByCorreo(correo_institucional: string, profileData: any) {
    return await ProfileService.updateProfileByCorreo(correo_institucional, profileData);
  }

  static async getUserRoles() {
    return await RoleService.getRoles();
  }

  static async getAuditLogs(tabla?: string) {
    return await AuditService.getAuditLogs(tabla);
  }
}
