import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, FlatList, TouchableOpacity, Image, ActivityIndicator, Alert } from 'react-native';
import { supabase } from '../../config/supabase';

// --- Componentes de la Pantalla ---

const TopNavbar = ({ navigation }) => (
  <View style={styles.navbar}>
    <Image source={require('../../assets/LOGO2.png')} style={styles.logoImage} />
    <View style={styles.navButtons}>
      <TouchableOpacity onPress={() => navigation.navigate('MerchantForm')}>
        <Text style={styles.navButtonText}>Para Comercios</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
        <Text style={styles.navButtonText}>Mi Perfil</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={async () => {
          const { error } = await supabase.auth.signOut();
          if (error) Alert.alert('Error', 'No se pudo cerrar la sesión.');
        }}>
        <Text style={styles.navButtonText}>Salir</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const getCategoryEmoji = (categoryName) => {
  const name = categoryName.toLowerCase();
  if (name.includes('padel')) return '🎾';
  if (name.includes('gym') || name.includes('gimnasio')) return '🏋️';
  if (name.includes('muay thai')) return '🥋';
  if (name.includes('yoga')) return '🧘';
  if (name.includes('crossfit')) return '💪';
  if (name.includes('pilates')) return '🧘‍♀️';
  if (name.includes('boxeo')) return '🥊';
  return '🤸'; // Un emoji por defecto
};

const CategoryCarousel = ({ categories }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Descubre tu próxima actividad</Text>
    <FlatList
      data={categories}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.categoryCard}>
          <Text style={styles.categoryEmoji}>{getCategoryEmoji(item.name)}</Text>
          <Text style={styles.categoryText}>{item.name}</Text>
        </View>
      )}
      contentContainerStyle={{ paddingHorizontal: 10 }}
    />
  </View>
);

const VenueDashboard = ({ venues }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Explora nuestros comercios aliados</Text>
    {venues.map(venue => (
      <View key={venue.id} style={styles.venueCard}>
        <Image 
          source={{ uri: venue.image_url || `https://placehold.co/600x400/1A202C/4FD1C5?text=${venue.name}` }} 
          style={styles.venueImage} 
        />
        <View style={styles.venueInfo}>
            <Text style={styles.venueName}>{venue.name}</Text>
            <Text style={styles.venueCategory}>{venue.categories.name || 'Sin categoría'}</Text>
        </View>
      </View>
    ))}
  </View>
);

const CreditsWidget = ({ navigation }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Recarga tus Créditos</Text>
    <View style={styles.creditsWidget}>
      <View style={styles.rateDisplay}>
        <Text style={styles.rateText}>1 USD</Text>
        <Text style={styles.rateArrow}>➔</Text>
        <Text style={styles.rateText}>36.50 Bs</Text>
        <Text style={styles.rateArrow}>➔</Text>
        <Text style={styles.rateText}>1 Crédito*</Text>
      </View>
       <Text style={styles.creditFootnote}>*La compra mínima es de 2.5 USD por 1 crédito.</Text>
      <View style={styles.examples}>
        <Text style={styles.exampleText}>• 3 créditos = 1 día en gym</Text>
        <Text style={styles.exampleText}>• 5 créditos = 1 sesión de pilates</Text>
        <Text style={styles.exampleText}>• 8 créditos = 1 clase de pádel</Text>
      </View>
      <TouchableOpacity style={styles.rechargeButton} onPress={() => navigation.navigate('Recharge')}>
        <Text style={styles.rechargeButtonText}>Recargar Créditos</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// --- Pantalla Principal ---

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch Categories
        const { data: categoriesData, error: categoriesError } = await supabase
          .from('categories')
          .select('*');
        if (categoriesError) throw categoriesError;
        setCategories(categoriesData);

        // Fetch Venues
        const { data: venuesData, error: venuesError } = await supabase
          .from('venues')
          .select('id, name, image_url, categories (name)'); // Join with categories
        if (venuesError) throw venuesError;
        setVenues(venuesData);

      } catch (error) {
        Alert.alert('Error', 'No se pudieron cargar los datos. ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#4FD1C5" style={{flex: 1}} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <TopNavbar navigation={navigation} />
      <ScrollView>
        <CategoryCarousel categories={categories} />
        <VenueDashboard venues={venues} />
        <CreditsWidget navigation={navigation} />
      </ScrollView>
    </SafeAreaView>
  );
}

// --- Estilos ---

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A202C' },
  navbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#2D3748' },
  logoImage: { width: 120, height: 40, resizeMode: 'contain' },
  navButtons: { flexDirection: 'row' },
  navButtonText: { color: '#4FD1C5', marginLeft: 15 },
  section: { marginVertical: 15 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 20, marginBottom: 15 },
  categoryCard: { backgroundColor: '#2D3748', padding: 15, borderRadius: 10, marginRight: 10, alignItems: 'center', minWidth: 100 },
  categoryEmoji: { fontSize: 30, marginBottom: 5 },
  categoryText: { color: '#E2E8F0', fontSize: 14 },
  venueCard: { backgroundColor: '#2D3748', borderRadius: 10, marginHorizontal: 20, marginBottom: 15, overflow: 'hidden' },
  venueImage: { width: '100%', height: 150 },
  venueInfo: { padding: 15 },
  venueName: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  venueCategory: { color: '#A0AEC0', fontSize: 14, marginTop: 4 },
  creditsWidget: { backgroundColor: '#2D3748', marginHorizontal: 20, borderRadius: 10, padding: 20, alignItems: 'center' },
  rateDisplay: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  rateText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  rateArrow: { color: '#4FD1C5', fontSize: 20, marginHorizontal: 10 },
  creditFootnote: { color: '#A0AEC0', fontSize: 12, fontStyle: 'italic', marginBottom: 15 },
  examples: { marginVertical: 10, alignSelf: 'flex-start' },
  exampleText: { color: '#E2E8F0', fontSize: 14, marginBottom: 5 },
  rechargeButton: { backgroundColor: '#4FD1C5', paddingVertical: 15, borderRadius: 8, alignItems: 'center', marginTop: 20, width: '100%' },
  rechargeButtonText: { color: '#1A202C', fontWeight: 'bold', fontSize: 16 },
});
