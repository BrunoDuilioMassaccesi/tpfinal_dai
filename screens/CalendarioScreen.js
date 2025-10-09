import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';

export default function CalendarioScreen({ navigation }) {
  const [markedDates, setMarkedDates] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [reservas, setReservas] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const loadReservas = async () => {
      const data = await AsyncStorage.getItem('reservas');
      let reservasArr = [];
      if (data) reservasArr = JSON.parse(data);
      setReservas(reservasArr);
      // Marcar fechas con reservas
      const marks = {};
      reservasArr.forEach(r => {
        // Suponiendo formato dd/mm/yyyy
        const [day, month, year] = r.fecha.split('/');
        const iso = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        marks[iso] = {
          marked: true,
          dotColor: '#FF6B35',
          selected: selectedDate === iso,
        };
      });
      setMarkedDates(marks);
    };
    loadReservas();
  }, [selectedDate]);

  useEffect(() => {
    if (!selectedDate) {
      setFiltered([]);
      return;
    }
    // Filtrar reservas del día seleccionado
    const filtered = reservas.filter(r => {
      const [day, month, year] = r.fecha.split('/');
      const iso = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
      return iso === selectedDate;
    });
    setFiltered(filtered);
  }, [selectedDate, reservas]);

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Calendario de Reservas</Text>
      <Calendar
        markedDates={{
          ...markedDates,
          ...(selectedDate ? { [selectedDate]: { selected: true, selectedColor: '#FF6B35', marked: true, dotColor: '#FF6B35' } } : {})
        }}
        onDayPress={day => setSelectedDate(day.dateString)}
        theme={{
          selectedDayBackgroundColor: '#FF6B35',
          todayTextColor: '#FF6B35',
          dotColor: '#FF6B35',
          arrowColor: '#FF6B35',
        }}
        style={styles.calendar}
      />
      <View style={styles.reservasBox}>
        {selectedDate && filtered.length === 0 && (
          <Text style={styles.noReserva}>No hay reservas para este día.</Text>
        )}
        <FlatList
          data={filtered}
          keyExtractor={(_, idx) => idx.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.restaurante}</Text>
              <Text style={styles.cardDetail}>Nombre: <Text style={styles.bold}>{item.nombre}</Text></Text>
              <Text style={styles.cardDetail}>Comensales: {item.comensales}</Text>
              <Text style={styles.cardDetail}>Hora: {item.hora}</Text>
              <TouchableOpacity
                style={styles.goButton}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Mapa', {
                  restaurante: item.restaurante,
                  direccion: item.restaurante,
                })}
              >
                <Text style={styles.goButtonText}>Ir al restaurante</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F5FF' },
  title: { fontSize: 24, fontWeight: '700', margin: 24, color: '#FF6B35', textAlign: 'center' },
  calendar: { borderRadius: 16, marginHorizontal: 16, marginBottom: 8, elevation: 2 },
  reservasBox: { flex: 1, padding: 16 },
  noReserva: { textAlign: 'center', color: '#888', marginTop: 24 },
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
