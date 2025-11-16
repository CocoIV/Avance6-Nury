import React, { useEffect, useState } from 'react';
import { AuditService } from '../services/auditService';

interface Props {
  tabla?: string;
}

export const AuditLogViewer: React.FC<Props> = ({ tabla }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogs = async () => {
      const result = await AuditService.getAuditLogs(tabla);
      if (result.error) {
        if (typeof result.error === 'string') setError(result.error);
        else if (result.error.message) setError(result.error.message);
        else setError('Error desconocido');
      } else {
        setLogs(result.data || []);
      }
    };
    fetchLogs();
  }, [tabla]);

  return (
    <div>
      <h3>Bitácora de auditoría</h3>
      {error && <div style={{color:'red'}}>{error}</div>}
      {logs.length === 0 ? (
        <div>No hay registros de auditoría.</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Tabla</th>
              <th>Acción</th>
              <th>Registro</th>
              <th>Usuario</th>
              <th>Campo</th>
              <th>Valor anterior</th>
              <th>Valor nuevo</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td>{log.tabla}</td>
                <td>{log.accion}</td>
                <td>{log.registro_id}</td>
                <td>{log.usuario_id}</td>
                <td>{log.campo_modificado}</td>
                <td>{log.valor_anterior}</td>
                <td>{log.valor_nuevo}</td>
                <td>{log.cuando}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
