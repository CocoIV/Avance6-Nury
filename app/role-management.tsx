
import React from 'react';
import { RoleManagement } from '../modules/gestion-usuarios/components/RoleManagement';

export default function RoleManagementScreen() {
  // Aquí deberías obtener los valores reales desde la sesión o contexto
  const userId = 'demo-user-id';
  const currentRoleId = 1;
  const isAdmin = true;
  return <RoleManagement userId={userId} currentRoleId={currentRoleId} isAdmin={isAdmin} />;
}
