import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, RefreshControl, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ReservasScreen({ navigation }) {
  const [reservas, setReservas] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadReservas = async () => {
    setRefreshing(true);
    try {
      const data = await AsyncStorage.getItem('reservas');
      if (data) setReservas(JSON.parse(data));
      else setReservas([]);
    } catch {
      setReservas([]);
    }
    setRefreshing(false);
  };

  useEffect(() => {
    loadReservas();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Mis Reservas</Text>
      <FlatList
        data={reservas}
        keyExtractor={(_, idx) => idx.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No hay reservas aún.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.restaurante}</Text>
            <Text style={styles.cardDetail}>Nombre: <Text style={styles.bold}>{item.nombre}</Text></Text>
            <Text style={styles.cardDetail}>Comensales: {item.comensales}</Text>
            <Text style={styles.cardDetail}>Fecha: {item.fecha}</Text>
            <Text style={styles.cardDetail}>Hora: {item.hora}</Text>
            <TouchableOpacity
              style={styles.goButton}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Mapa', {
                restaurante: item.restaurante,
                direccion: item.restaurante // Aquí puedes mapear a una dirección real si tienes esa info
              })}
            >
              <Text style={styles.goButtonText}>Ir</Text>
            </TouchableOpacity>
          </View>
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadReservas} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F5FF' },
  title: { fontSize: 26, fontWeight: '700', margin: 24, color: '#333', textAlign: 'center' },
  list: { padding: 16 },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6, color: '#FF6B35' },
  cardDetail: { fontSize: 15, marginBottom: 2, color: '#444' },
  bold: { fontWeight: '700', color: '#222' },
  goButton: {
    marginTop: 12,
    backgroundColor: '#FF6B35',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  goButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 1,
  },
});
