import React, { useState } from 'react';
import { Alert, StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, StatusBar, ScrollView, Image } from 'react-native';
import { supabase } from '../../config/supabase';
import AuthInfoPanel from '../../components/AuthInfoPanel';
import VenuePreview from '../../components/VenuePreview';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signUpWithEmail() {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      Alert.alert('Error en el Registro', error.message);
    } else {
      Alert.alert('¡Registro Exitoso!', 'Revisa tu correo para confirmar tu cuenta.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    }
    setLoading(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={require('../../assets/LOGO2.png')} style={styles.logoImage} />
        <AuthInfoPanel />
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            placeholder="correo@ejemplo.com"
            placeholderTextColor="#888"
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            onChangeText={setPassword}
            value={password}
            secureTextEntry
            placeholder="Contraseña"
            placeholderTextColor="#888"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            onChangeText={setConfirmPassword}
            value={confirmPassword}
            secureTextEntry
            placeholder="Confirmar Contraseña"
            placeholderTextColor="#888"
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.button} onPress={signUpWithEmail} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? 'Registrando...' : 'Crear Cuenta'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.linkText}>¿Ya tienes cuenta? Inicia Sesión</Text>
          </TouchableOpacity>
        </View>
        <VenuePreview />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logoImage: {
    width: 200,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  form: {
    width: '100%',
  },
  input: {
    height: 50,
    width: '100%',
    borderColor: '#4A5568',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    color: '#FFFFFF',
    backgroundColor: '#2D3748',
  },
  button: {
    backgroundColor: '#4FD1C5',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#1A202C',
    fontWeight: 'bold',
    fontSize: 16,
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#4FD1C5',
    fontSize: 14,
  },
});
