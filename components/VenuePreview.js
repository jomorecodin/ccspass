import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { supabase } from '../config/supabase';

const VenuePreview = () => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVenues = async () => {
      try {
        const { data, error } = await supabase
          .from('venues')
          .select('id, name, image_url')
          .limit(3); // Traemos solo 3 para el sneak peek

        if (error) throw error;
        setVenues(data);
      } catch (error) {
        // No mostramos alerta para no ser intrusivos en la pantalla de Auth
        console.error('Error fetching venues for preview:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVenues();
  }, []);

  if (loading) {
    return <ActivityIndicator color="#4FD1C5" style={{ marginVertical: 20 }} />;
  }

  if (!venues || venues.length === 0) {
    return null; // No mostrar nada si no hay comercios
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Explora nuestros comercios aliados!</Text>
      <View style={styles.venueList}>
        {venues.map(item => (
          <View key={item.id} style={styles.venueCard}>
            <Image
              source={{ uri: item.image_url || `https://placehold.co/200x150/2D3748/FFFFFF?text=${item.name}` }}
              style={styles.venueImage}
            />
          </View>
        ))}
      </View>
      <Text style={styles.footerText}>¡Y muchos más! Inicia sesión para descubrir.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: '#2D3748',
    borderRadius: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  venueList: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  venueCard: {
    width: 100,
    height: 70,
    borderRadius: 8,
    marginHorizontal: 5,
    overflow: 'hidden',
    backgroundColor: '#1A202C'
  },
  venueImage: {
    width: '100%',
    height: '100%',
  },
  footerText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#A0AEC0',
    textAlign: 'center',
  },
});

export default VenuePreview;

