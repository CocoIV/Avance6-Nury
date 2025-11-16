
import React, { useState } from 'react';
import { Button, Dimensions, StyleSheet, Text, TextInput, View } from 'react-native';
import { UserLogic } from '../logic/userLogic';

export const RegisterForm: React.FC = () => {
  const [form, setForm] = useState({
    nombre_completo: '',
    correo_institucional: '',
    hashed_password: '',
    rol_id: 1,
    contacto_telefono: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);
    const result = await UserLogic.registerUser(form);
    if (result.error) {
      if (typeof result.error === 'string') setError(result.error);
      else if (result.error.message) setError(result.error.message);
      else setError('Error desconocido');
    } else {
      setSuccess('Usuario registrado correctamente');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formBox}>
        <Text style={styles.title}>Registro de usuario</Text>
        <TextInput
          placeholder="Nombre completo"
          value={form.nombre_completo}
          onChangeText={text => handleChange('nombre_completo', text)}
          style={styles.input}
        />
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
        <TextInput
          placeholder="Teléfono"
          value={form.contacto_telefono}
          onChangeText={text => handleChange('contacto_telefono', text)}
          style={styles.input}
        />
        <Button title="Registrar" onPress={handleSubmit} />
        {error && <Text style={styles.error}>{error}</Text>}
        {success && <Text style={styles.success}>{success}</Text>}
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
});
