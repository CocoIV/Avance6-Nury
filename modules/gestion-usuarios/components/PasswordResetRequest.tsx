
import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { UserService } from '../services/userService';

export const PasswordResetRequest: React.FC = () => {
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);
    const result = await UserService.requestPasswordReset(correo);
    if (result.error) {
      if (typeof result.error === 'string') setError(result.error);
      else if (result.error.message) setError(result.error.message);
      else setError('Error desconocido');
    } else {
      setSuccess('Solicitud de recuperación enviada. Revisa tu correo.');
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Correo institucional"
        value={correo}
        onChangeText={setCorreo}
        autoCapitalize="none"
        style={{ marginBottom: 10, borderWidth: 1, borderColor: '#ccc', padding: 8 }}
      />
      <Button title="Solicitar recuperación" onPress={handleSubmit} />
      {error && <Text style={{color:'red'}}>{error}</Text>}
      {success && <Text style={{color:'green'}}>{success}</Text>}
    </View>
  );
};
