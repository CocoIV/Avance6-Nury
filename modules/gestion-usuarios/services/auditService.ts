import { supabase } from '../../../lib/supabase';

export class AuditService {
  static async getAuditLogs(tabla?: string) {
    let query = supabase.from('audit_log').select('*');
    if (tabla) query = query.eq('tabla', tabla);
    const { data, error } = await query;
    return { data, error };
  }
}
