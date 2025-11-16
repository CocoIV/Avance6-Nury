
import React from 'react';
import { TwoFactorSetup } from '../modules/gestion-usuarios/components/TwoFactorSetup';

export default function TwoFactorSetupScreen() {
  // Aquí deberías obtener el userId real desde la sesión
  const userId = 'demo-user-id';
  return <TwoFactorSetup userId={userId} />;
}
