import React from 'react';
import { AltRecovery } from '../modules/gestion-usuarios/components/AltRecovery';

// Aquí deberías obtener el userId del contexto de sesión o props
const userId = 'demo-user-id';

export default function AltRecoveryScreen() {
  return <AltRecovery userId={userId} />;
}
