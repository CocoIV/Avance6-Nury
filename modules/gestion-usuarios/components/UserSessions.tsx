import React, { useEffect, useState } from 'react';
import { UserService } from '../services/userService';

interface Props {
  userId: string;
}

export const UserSessions: React.FC<Props> = ({ userId }) => {
  const [sessions, setSessions] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchSessions = async () => {
      const result = await UserService.getSessions(userId);
      if (result.error) {
        if (typeof result.error === 'string') setError(result.error);
        else if (result.error.message) setError(result.error.message);
        else setError('Error desconocido');
      } else {
        setSessions(result.data || []);
      }
    };
    fetchSessions();
  }, [userId]);

  const handleCloseSession = async (sessionId: string) => {
    setError(null);
    setSuccess(null);
    const result = await UserService.closeSession(sessionId);
    if (result.error) {
      if (typeof result.error === 'string') setError(result.error);
      else if (result.error.message) setError(result.error.message);
      else setError('Error desconocido');
    } else {
      setSuccess('Sesión cerrada correctamente');
      setSessions(sessions.map(s => s.id === sessionId ? { ...s, is_active: false } : s));
    }
  };

  return (
    <div>
      <h3>Sesiones activas</h3>
      {sessions.length === 0 ? (
        <div>No hay sesiones activas.</div>
      ) : (
        <ul>
          {sessions.map(session => (
            <li key={session.id}>
              <div>Dispositivo: {session.device || 'Desconocido'}</div>
              <div>Ubicación: {session.location_approx || 'N/A'}</div>
              <div>Inicio: {session.started_at}</div>
              <div>Estado: {session.is_active ? 'Activa' : 'Cerrada'}</div>
              {session.is_active && (
                <button onClick={() => handleCloseSession(session.id)}>Cerrar sesión</button>
              )}
            </li>
          ))}
        </ul>
      )}
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
    </div>
  );
};
