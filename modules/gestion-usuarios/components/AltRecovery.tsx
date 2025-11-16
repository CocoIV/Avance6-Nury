
import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { supabase } from '../../../lib/supabase';

interface Props {
  userId: string;
}

export const AltRecovery: React.FC<Props> = ({ userId }) => {
  const [method, setMethod] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);
    // Simulación: registrar solicitud de recuperación alternativa
    const { error } = await supabase
      .from('password_resets')
      .insert({ user_id: userId, token: 'ALT_RECOVERY', requested_at: new Date().toISOString(), expires_at: new Date(Date.now() + 24*60*60*1000).toISOString(), used: false })
      .select();
    if (error) setError(error.message);
    else setSuccess('Solicitud de recuperación alternativa registrada. Un administrador validará tu identidad.');
  };

  return (
    <View>
      <Text style={{marginBottom: 5}}>Método alternativo:</Text>
      {/* Puedes usar un picker de React Native para mejor UX */}
      <TextInput
        placeholder="Método (correo_personal, telefono, manual)"
        value={method}
        onChangeText={setMethod}
        style={{ marginBottom: 10, borderWidth: 1, borderColor: '#ccc', padding: 8 }}
      />
      <TextInput
        placeholder="Contacto alternativo"
        value={contact}
        onChangeText={setContact}
        style={{ marginBottom: 10, borderWidth: 1, borderColor: '#ccc', padding: 8 }}
      />
      <Button title="Solicitar recuperación" onPress={handleSubmit} />
      {error && <Text style={{color:'red'}}>{error}</Text>}
      {success && <Text style={{color:'green'}}>{success}</Text>}
    </View>
  );
};
