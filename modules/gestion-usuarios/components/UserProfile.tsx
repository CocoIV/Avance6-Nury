

import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { UserLogic } from '../logic/userLogic';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
  },
  box: {
    width: '100%',
    maxWidth: 400,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 18,
    textAlign: 'center',
  },
  input: {
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
  success: {
    color: 'green',
    marginTop: 10,
    textAlign: 'center',
  },
  section: {
    marginTop: 18,
    gap: 10,
  },
});


interface Props {
  correo_institucional: string;
}

export const UserProfile: React.FC<Props> = ({ correo_institucional }) => {

  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    const fetchProfile = async () => {
      const result = await UserLogic.getUserProfileByCorreo(correo_institucional);
      if (result.error) {
        if (typeof result.error === 'string') setError(result.error);
        else if (result.error.message) setError(result.error.message);
        else setError('Error desconocido');
      } else {
        setProfile(result.data);
        setForm(result.data || {});
      }
    };
    fetchProfile();
  }, [correo_institucional]);

  const handleChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);
    const result = await UserLogic.updateUserProfileByCorreo(correo_institucional, form);
    if (result.error) {
      if (typeof result.error === 'string') setError(result.error);
      else if (result.error.message) setError(result.error.message);
      else setError('Error desconocido');
    } else {
      setSuccess('Perfil actualizado correctamente');
      setEdit(false);
      setProfile(result.data);
    }
  };

  if (error) return <View style={styles.container}><Text style={styles.error}>{error}</Text></View>;
  if (!profile) return <View style={styles.container}><Text>Cargando perfil...</Text></View>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!edit ? (
        <View style={styles.box}>
          <Text style={styles.title}>Perfil de usuario</Text>
          <Text>Nombre: {profile.nombre_completo}</Text>
          <Text>Correo institucional: {profile.correo_institucional}</Text>
          <Text>Teléfono: {profile.contacto_telefono}</Text>
          <Text>Rol: {profile.rol_id}</Text>
          <Text>Preferencias: {JSON.stringify(profile.preferencias)}</Text>
          <Text>Filtros de dieta: {JSON.stringify(profile.filtros_dieta)}</Text>
          <Text>Notificaciones: {JSON.stringify(profile.notificaciones)}</Text>
          <Button title="Editar perfil" onPress={() => setEdit(true)} />
          <View style={styles.section}>
            <Button title="Cambiar contraseña" onPress={() => router.push('/password-reset-request')} />
            <Button title="Sesiones activas" onPress={() => router.push('/user-sessions')} />
            <Button title="Historial de roles" onPress={() => router.push('/role-change-history')} />
            <Button title="Gestión de roles" onPress={() => router.push('/role-management')} />
            <Button title="Activar/Desactivar 2FA" onPress={() => router.push('/two-factor-setup')} />
            <Button title="Verificar 2FA" onPress={() => router.push('/two-factor-verify')} />
            <Button title="Recuperación alternativa" onPress={() => router.push('/alt-recovery')} />
            <Button title="Ver auditoría" onPress={() => router.push('/audit-log-viewer')} />
          </View>
        </View>
      ) : (
        <View style={styles.box}>
          <Text style={styles.title}>Editar perfil</Text>
          <TextInput
            placeholder="Preferencias"
            value={form.preferencias || ''}
            onChangeText={text => handleChange('preferencias', text)}
            style={styles.input}
          />
          <TextInput
            placeholder="Filtros de dieta"
            value={form.filtros_dieta || ''}
            onChangeText={text => handleChange('filtros_dieta', text)}
            style={styles.input}
          />
          <TextInput
            placeholder="Notificaciones"
            value={form.notificaciones || ''}
            onChangeText={text => handleChange('notificaciones', text)}
            style={styles.input}
          />
          <Button title="Guardar" onPress={handleSubmit} />
          <Button title="Cancelar" onPress={() => setEdit(false)} />
        </View>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
      {success && <Text style={styles.success}>{success}</Text>}
    </ScrollView>
  );
};
