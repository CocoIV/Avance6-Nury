import React, { useState } from 'react';
import { supabase } from '../../../lib/supabase';

interface Props {
  userId: string;
}

export const UnlockUser: React.FC<Props> = ({ userId }) => {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const { error } = await supabase
      .from('users')
      .update({ locked_until: null, failed_login_attempts: 0 })
      .eq('id', userId);
    if (error) {
      setError(error.message);
    } else {
      setSuccess('Usuario desbloqueado correctamente');
    }
  };

  return (
    <form onSubmit={handleUnlock}>
      <button type="submit">Desbloquear usuario</button>
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
    </form>
  );
};
