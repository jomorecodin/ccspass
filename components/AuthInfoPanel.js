import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AuthInfoPanel = () => {
  return (
    <View style={styles.infoContainer}>
      <Text style={styles.infoTitle}>¿Cómo funciona CaracasPass?</Text>
      <Text style={styles.infoText}>
        Usa créditos para acceder a entrenamientos ilimitados en los mejores gimnasios y estudios de la ciudad.
      </Text>
      <Text style={styles.infoText}>
        Nuestro modelo te da la flexibilidad de explorar diferentes actividades y lugares sin compromisos a largo plazo. ¡Un solo pase, acceso a todo!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  infoContainer: {
    width: '100%',
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#2D3748', // Un gris oscuro, como en Cashea
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 16,
    color: '#A0AEC0', // Un gris más claro para el texto
    textAlign: 'center',
    marginBottom: 8,
  },
});

export default AuthInfoPanel;
