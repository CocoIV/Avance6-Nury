export interface AuditLog {
  id: number;
  tabla: string;
  accion: 'INSERT' | 'UPDATE' | 'DELETE';
  registro_id: string;
  usuario_id?: string;
  campo_modificado?: string;
  valor_anterior?: string;
  valor_nuevo?: string;
  cuando: string;
  metadatos?: any;
}
