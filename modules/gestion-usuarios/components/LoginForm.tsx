

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useUser } from '../context/UserContext';
import { UserLogic } from '../logic/userLogic';

export const LoginForm: React.FC = () => {
  const [form, setForm] = useState({
    correo_institucional: '',
    hashed_password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();
  const { setCorreo } = useUser();

  const handleChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);
    const result: { data: any; error: any } = await UserLogic.loginUser(form.correo_institucional, form.hashed_password);
    if (result.error) {
      if (typeof result.error === 'string') setError(result.error);
      else if (result.error.message) setError(result.error.message);
      else setError('Error desconocido');
    } else if (result.data) {
      setSuccess('Inicio de sesión exitoso');
      setCorreo(form.correo_institucional);
      setTimeout(() => {
        router.replace('/profile');
      }, 800);
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formBox}>
        <Text style={styles.title}>Iniciar sesión</Text>
        <TextInput
          placeholder="Correo institucional"
          value={form.correo_institucional}
          onChangeText={text => handleChange('correo_institucional', text)}
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          placeholder="Contraseña"
          value={form.hashed_password}
          onChangeText={text => handleChange('hashed_password', text)}
          secureTextEntry
          style={styles.input}
        />
        <Button title="Iniciar sesión" onPress={handleSubmit} />
        {error && <Text style={styles.error}>{error}</Text>}
        {success && <Text style={styles.success}>{success}</Text>}
        <TouchableOpacity onPress={() => router.push('/register')} style={styles.linkBtn}>
          <Text style={styles.linkText}>¿No tienes cuenta? Regístrate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '100%',
    height: Dimensions.get('window').height,
  },
  formBox: {
    width: '90%',
    maxWidth: 400,
    padding: 24,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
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
  linkBtn: {
    marginTop: 18,
    alignItems: 'center',
  },
  linkText: {
    color: '#007AFF',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
