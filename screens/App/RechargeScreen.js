import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function RechargeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Pantalla de Recarga</Text>
        <Text style={styles.text}>
          Aquí se manejará el proceso de recarga de créditos, mostrando métodos de pago y montos.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#A0AEC0',
    textAlign: 'center',
  },
});
