import React, { useState } from 'react';
import { supabase } from '../../../lib/supabase';

interface Props {
  userId: string;
}

export const TwoFactorSetup: React.FC<Props> = ({ userId }) => {
  const [enabled, setEnabled] = useState(false);
  const [secret, setSecret] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleEnable = async () => {
    setError(null);
    setSuccess(null);
    // Simulación: generar secreto (en producción usar librería TOTP)
    const generatedSecret = Math.random().toString(36).slice(2, 12).toUpperCase();
    const { error } = await supabase
      .from('users')
      .update({ two_fa_enabled: true, two_fa_secret: generatedSecret })
      .eq('id', userId);
    if (error) {
      setError(error.message);
    } else {
      setSecret(generatedSecret);
      setEnabled(true);
      setSuccess('Doble factor activado. Guarda este código: ' + generatedSecret);
    }
  };

  const handleDisable = async () => {
    setError(null);
    setSuccess(null);
    const { error } = await supabase
      .from('users')
      .update({ two_fa_enabled: false, two_fa_secret: null })
      .eq('id', userId);
    if (error) {
      setError(error.message);
    } else {
      setEnabled(false);
      setSecret('');
      setSuccess('Doble factor desactivado');
    }
  };

  return (
    <div>
      <h3>Configuración de doble factor (2FA)</h3>
      {!enabled ? (
        <button onClick={handleEnable}>Activar 2FA</button>
      ) : (
        <div>
          <div>Secreto actual: {secret}</div>
          <button onClick={handleDisable}>Desactivar 2FA</button>
        </div>
      )}
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
    </div>
  );
};
