import React, { useState } from 'react';

interface Props {
  userId: string;
  expectedSecret: string;
}

export const TwoFactorVerify: React.FC<Props> = ({ userId, expectedSecret }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    // Simulación: comparar código ingresado con el secreto
    if (code === expectedSecret) {
      setSuccess('Código verificado correctamente');
    } else {
      setError('Código incorrecto');
    }
  };

  return (
    <form onSubmit={handleVerify}>
      <input name="code" placeholder="Código 2FA" value={code} onChange={e => setCode(e.target.value)} />
      <button type="submit">Verificar</button>
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
    </form>
  );
};
