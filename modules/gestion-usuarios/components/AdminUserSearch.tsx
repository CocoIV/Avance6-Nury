import React, { useState } from 'react';
import { supabase } from '../../../lib/supabase';

export const AdminUserSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults([]);
    // Buscar por nombre, correo o rol
    const { data, error } = await supabase
      .from('admin_user_search')
      .select('*')
      .or(`nombre_completo.ilike.%${query}%,correo_institucional.ilike.%${query}%,rol.ilike.%${query}%`);
    if (error) {
      setError(error.message);
    } else {
      setResults(data || []);
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          placeholder="Buscar usuario por nombre, correo o rol"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
      <ul>
        {results.map(user => (
          <li key={user.id}>
            <div>Nombre: {user.nombre_completo}</div>
            <div>Correo: {user.correo_institucional}</div>
            <div>Rol: {user.rol}</div>
            <div>Estado: {user.is_active ? 'Activo' : 'Inactivo'}</div>
            <div>Fecha de registro: {user.created_at}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};
