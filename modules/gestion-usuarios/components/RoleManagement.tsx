import React, { useEffect, useState } from 'react';
import { RoleService } from '../services/roleService';
import { UserService } from '../services/userService';

interface Props {
  userId: string;
  currentRoleId: number;
  isAdmin: boolean;
}

export const RoleManagement: React.FC<Props> = ({ userId, currentRoleId, isAdmin }) => {
  const [roles, setRoles] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState<number>(currentRoleId);
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoles = async () => {
      const result = await RoleService.getRoles();
      if (result.error) {
        if (typeof result.error === 'string') setError(result.error);
        else if (result.error.message) setError(result.error.message);
        else setError('Error desconocido');
      } else {
        setRoles(result.data || []);
      }
    };
    fetchRoles();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!isAdmin) {
      setError('Solo administradores pueden cambiar roles.');
      return;
    }
    const result = await UserService.changeUserRole(userId, selectedRole, motivo, userId);
    if (result.error) {
      if (typeof result.error === 'string') setError(result.error);
      else if (result.error.message) setError(result.error.message);
      else setError('Error desconocido');
    } else {
      setSuccess('Rol actualizado correctamente');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Cambiar rol:</label>
      <select value={selectedRole} onChange={e => setSelectedRole(Number(e.target.value))}>
        {roles.map(role => (
          <option key={role.id} value={role.id}>{role.name}</option>
        ))}
      </select>
      <input name="motivo" placeholder="Motivo del cambio" value={motivo} onChange={e => setMotivo(e.target.value)} />
      <button type="submit">Actualizar rol</button>
      {error && <div style={{color:'red'}}>{error}</div>}
      {success && <div style={{color:'green'}}>{success}</div>}
    </form>
  );
};
