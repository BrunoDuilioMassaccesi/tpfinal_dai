import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Platform,
  Modal,
  FlatList,
  Alert,
  Vibration,
} from 'react-native';

export default function ReservationForm() {
  const [name, setName] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [guests, setGuests] = useState('2');
  const [time, setTime] = useState('20:00');
  const [modalVisible, setModalVisible] = useState(false);
  // validation error states
  const [nameError, setNameError] = useState('');
  const [restaurantError, setRestaurantError] = useState('');
  const [guestsError, setGuestsError] = useState('');
  const [timeError, setTimeError] = useState('');

  const restaurants = [
    'Mc Donalds',
    'Masunori',
    'Norimoto',
    'Don Zoilo',
    'Albamonte',
    'Kansas',
    'Tucson',
    'Rondinela',
    'La Hormiga',
    'Roldan',
  ];

  // validate and submit inside component so we can access state
  const validateAndSubmit = () => {
    // reset errors
    setNameError('');
    setRestaurantError('');
    setGuestsError('');
    setTimeError('');

    let valid = true;
    const trimmedName = name.trim();
    const trimmedGuests = String(guests).trim();
    const trimmedTime = String(time).trim();

    // Name: required, letters and spaces only (including accented chars)
    if (!trimmedName) {
      setNameError('El nombre es obligatorio');
      valid = false;
    } else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(trimmedName)) {
      setNameError('El nombre solo debe contener letras y espacios');
      valid = false;
    }

    // Restaurant: required
    if (!selectedRestaurant) {
      setRestaurantError('Seleccioná un restaurante');
      valid = false;
    }

    // Guests: must be integer number > 0
    if (!/^[0-9]+$/.test(trimmedGuests)) {
      setGuestsError('La cantidad debe ser un número entero');
      valid = false;
    } else if (parseInt(trimmedGuests, 10) <= 0) {
      setGuestsError('La cantidad debe ser mayor que 0');
      valid = false;
    }

    // Time: must contain only digits (user asked horario sean numeros)
    if (!/^[0-9]+$/.test(trimmedTime)) {
      setTimeError('El horario debe contener solo números (ej: 20 ó 2000)');
      valid = false;
    }

    if (!valid) return;

    // success: show confirmation (could be replaced with navigation or API call)
    Alert.alert(
      'Reserva creada',
      `Nombre: ${trimmedName}\nRestaurante: ${selectedRestaurant}\nComensales: ${trimmedGuests}\nHorario: ${trimmedTime}`
    );
    // vibrate on success: short vibration on Android, default on iOS
    try {
      if (Platform.OS === 'android') {
        Vibration.vibrate(200);
      } else {
        Vibration.vibrate();
      }
    } catch (e) {
      // ignore vibration errors
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🍽️</Text>
          <Text style={styles.appName}>ReservaYa</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={[styles.input, nameError && styles.inputError]}
            placeholder="Tu nombre"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (nameError) setNameError('');
            }}
          />
          {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

          <Text style={[styles.label, { marginTop: 16 }]}>Restaurante</Text>
          <TouchableOpacity style={[styles.select, restaurantError && styles.inputError]} onPress={() => setModalVisible(true)}>
            <Text style={styles.selectText}>{selectedRestaurant || 'Seleccionar restaurante'}</Text>
          </TouchableOpacity>
          {restaurantError ? <Text style={styles.errorText}>{restaurantError}</Text> : null}

          <Text style={[styles.label, { marginTop: 16 }]}>Cantidad de comensales</Text>
          <TextInput
            style={[styles.input, guestsError && styles.inputError]}
            placeholder="2"
            keyboardType={Platform.OS === 'ios' ? 'number-pad' : 'numeric'}
            value={String(guests)}
            onChangeText={(text) => {
              setGuests(text);
              if (guestsError) setGuestsError('');
            }}
          />
          {guestsError ? <Text style={styles.errorText}>{guestsError}</Text> : null}

          <Text style={[styles.label, { marginTop: 16 }]}>Horario</Text>
          <TextInput
            style={[styles.input, timeError && styles.inputError]}
            placeholder="20:00"
            value={time}
            onChangeText={(text) => {
              setTime(text);
              if (timeError) setTimeError('');
            }}
          />
          {timeError ? <Text style={styles.errorText}>{timeError}</Text> : null}

          <TouchableOpacity style={styles.submit} onPress={() => validateAndSubmit()}>
            <Text style={styles.submitText}>Reservar</Text>
          </TouchableOpacity>
        </View>

        <Modal visible={modalVisible} animationType="slide">
          <SafeAreaView style={styles.modalSafe}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Seleccionar restaurante</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>Cerrar</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={restaurants}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.row}
                  onPress={() => {
                    setSelectedRestaurant(item);
                    if (restaurantError) setRestaurantError('');
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.rowText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </SafeAreaView>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

// (validateAndSubmit is implemented inside the component)

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F5FF' },
  container: {
    padding: 24,
    paddingTop: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoEmoji: { fontSize: 48 },
  appName: { fontSize: 22, fontWeight: '700', marginTop: 8 },
  form: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  label: { fontSize: 14, color: '#6B6B6B', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  select: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFF',
  },
  selectText: { fontSize: 16, color: '#333' },
  submit: {
    marginTop: 20,
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  modalSafe: { flex: 1, backgroundColor: '#fff' },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  modalClose: { color: '#FF6B35', fontWeight: '600' },
  row: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  rowText: { fontSize: 16 },
  errorText: { color: '#D3382A', marginTop: 6 },
  inputError: { borderColor: '#D3382A' },
});
