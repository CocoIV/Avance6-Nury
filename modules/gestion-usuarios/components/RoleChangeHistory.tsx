import React, { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';

interface Props {
  userId: string;
}

export const RoleChangeHistory: React.FC<Props> = ({ userId }) => {
  const [changes, setChanges] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchChanges = async () => {
      const { data, error } = await supabase
        .from('user_role_changes')
        .select('*')
        .eq('user_id', userId);
      if (error) setError(error.message);
      else setChanges(data || []);
    };
    fetchChanges();
  }, [userId]);

  return (
    <div>
      <h3>Historial de cambios de rol</h3>
      {error && <div style={{color:'red'}}>{error}</div>}
      <ul>
        {changes.map(change => (
          <li key={change.id}>
            <div>Anterior: {change.rol_anterior}</div>
            <div>Nuevo: {change.rol_nuevo}</div>
            <div>Motivo: {change.motivo}</div>
            <div>Autorizado por: {change.autorizado_por}</div>
            <div>Fecha: {change.fecha}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};
