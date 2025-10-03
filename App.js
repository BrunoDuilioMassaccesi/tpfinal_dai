import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import ReservationForm from './screens/ReservationForm';

export default function App() {
  const [showForm, setShowForm] = useState(false);

  if (showForm) {
    return <ReservationForm />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.header}>
          {/* Logo placeholder - replace with an image in assets for production */}
          <View style={styles.logoContainer}>
            <Text style={styles.logoEmoji}>🍽️</Text>
          </View>
          <View style={styles.titleGroup}>
            <Text style={styles.title}>ReservaYa</Text>
            <Text style={styles.subtitle}>Reserva tu mesa en segundos</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Encuentra los mejores restaurantes cerca tuyo</Text>
          <Text style={styles.heroText} numberOfLines={3}>
            Explora, elige el horario y reserva al instante. Integración con mapas, calendario y notificaciones.
          </Text>
        </View>

        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.8} onPress={() => setShowForm(true)}>
          <Text style={styles.ctaText}>Comenzar</Text>
        </TouchableOpacity>

        <StatusBar style="dark" />
      </View>
    </SafeAreaView>
  );
}

const COLORS = {
  background: '#F7F5FF',
  primary: '#FF6B35',
  accent: '#FFB199',
  text: '#1E1E1E',
  muted: '#6B6B6B',
  white: '#FFFFFF',
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  logoEmoji: { fontSize: 34 },
  titleGroup: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 4,
  },
  hero: {
    marginTop: 24,
    flex: 1,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  heroText: {
    fontSize: 15,
    color: COLORS.muted,
    lineHeight: 22,
  },
  ctaButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  ctaText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
