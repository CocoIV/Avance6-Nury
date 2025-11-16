import React from 'react';
import { UserSessions } from '../modules/gestion-usuarios/components/UserSessions';

export default function UserSessionsScreen() {
  // Aquí deberías obtener el userId real desde la sesión
  const userId = 'demo-user-id';
  return <UserSessions userId={userId} />;
}
