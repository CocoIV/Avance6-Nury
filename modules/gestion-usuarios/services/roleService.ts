import { supabase } from '../../../lib/supabase';

export class RoleService {
  static async getRoles() {
    const { data, error } = await supabase.from('roles').select('*');
    return { data, error };
  }
}
