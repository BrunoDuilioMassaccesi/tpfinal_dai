import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function MapaScreen({ route }) {
  const { restaurante, direccion } = route.params;
  const [userLocation, setUserLocation] = useState(null);
  const [restauranteLocation, setRestauranteLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef(null);

  // Geocodificar dirección del restaurante
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // Solicitar permisos explícitos para Android
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          alert('Permiso de ubicación denegado. Activa los permisos ACCESS_FINE_LOCATION y ACCESS_COARSE_LOCATION en la configuración de la app.');
          setLoading(false);
          return;
        }
        // Ubicación usuario
        let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
        if (loc && loc.coords) {
          setUserLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
        } else {
          setUserLocation(null);
        }
        // Geocodificar dirección restaurante
        let geo = await Location.geocodeAsync(direccion);
        if (geo && geo.length > 0) {
          setRestauranteLocation({ latitude: geo[0].latitude, longitude: geo[0].longitude });
        } else {
          setRestauranteLocation(null);
        }
      } catch (e) {
        setUserLocation(null);
        setRestauranteLocation(null);
      }
      setLoading(false);
    })();
  }, [direccion]);

  if (loading) {
    return (
      <View style={styles.centered}><ActivityIndicator size="large" color="#FF6B35" /><Text>Cargando mapa...</Text></View>
    );
  }

  if (!userLocation || !restauranteLocation) {
    return (
      <View style={styles.centered}>
        <Text style={{ color: '#FF6B35', fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>No se pudo obtener la ubicación.</Text>
        <Text>Verifica los permisos de ubicación y que la dirección del restaurante sea válida.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: restauranteLocation.latitude,
          longitude: restauranteLocation.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation
        showsMyLocationButton
      >
        <Marker
          coordinate={restauranteLocation}
          title={restaurante}
          pinColor="#FF6B35"
        >
          <MaterialCommunityIcons name="silverware-fork-knife" size={32} color="#FF6B35" />
        </Marker>
      </MapView>
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>{restaurante}</Text>
        <Text style={styles.infoText}>{direccion}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  infoBox: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  infoTitle: { fontSize: 18, fontWeight: '700', color: '#FF6B35', marginBottom: 4 },
  infoText: { fontSize: 15, color: '#444' },
});
