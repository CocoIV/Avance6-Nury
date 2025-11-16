import React from 'react';
import { RoleChangeHistory } from '../modules/gestion-usuarios/components/RoleChangeHistory';

export default function RoleChangeHistoryScreen() {
  // Aquí deberías obtener el userId real desde la sesión
  const userId = 'demo-user-id';
  return <RoleChangeHistory userId={userId} />;
}
