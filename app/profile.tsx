
import React from 'react';
import { UserProfile } from '../modules/gestion-usuarios/components/UserProfile';
import { useUser } from '../modules/gestion-usuarios/context/UserContext';

export default function ProfileScreen() {
  const { correo_institucional } = useUser();
  if (!correo_institucional) return <div style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}><p>Cargando usuario...</p></div>;
  return <UserProfile correo_institucional={correo_institucional} />;
}
