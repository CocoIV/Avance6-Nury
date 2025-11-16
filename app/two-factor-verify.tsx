import React from 'react';
import { TwoFactorVerify } from '../modules/gestion-usuarios/components/TwoFactorVerify';

export default function TwoFactorVerifyScreen() {
  // Aquí deberías obtener el userId y expectedSecret reales desde la sesión
  const userId = 'demo-user-id';
  const expectedSecret = 'demo-secret';
  return <TwoFactorVerify userId={userId} expectedSecret={expectedSecret} />;
}
