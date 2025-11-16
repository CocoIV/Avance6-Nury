import React, { useState } from 'react';
import { supabase } from '../../../lib/supabase';

interface Props {
  userId: string;
}

export const DeactivateUser: React.FC<Props> = ({ userId }) => {
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleDeactivate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const { error } = await supabase
      .from('users')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', userId);
    if (error) {
      setError(error.message);
    } else {
      setSuccess('Usuario desactivado correctamente');
      // Opcional: registrar motivo en tabla de auditoría o historial
    }
  };

  return (
    <form onSubmit={handleDeactivate}>
      <input
        name="motivo"
        placeholder="Motivo de desactivación (opcional)"
        value={motivo}
        onChange={e => setMotivo(e.target.value)}
        maxLength={100}
      />
      <button type="submit">Desactivar usuario</button>
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
    </form>
  );
};
