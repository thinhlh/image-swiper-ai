import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useMedia } from '../context/MediaContext';
import { useStorageInfo } from '../hooks/useStorageInfo';
import type { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Overview'>;

export function OverviewScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { totalCount, isLoading } = useMedia();
  const { totalFormatted } = useStorageInfo();

  if (isLoading && totalCount === 0) {
    return <LoadingSpinner message="Loading your library..." />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.emoji}>📊</Text>
        <Text style={styles.title}>Your Library</Text>

        <View style={styles.statsRow}>
          <StatCard value={String(totalCount)} label="Total items" />
          <StatCard value={totalFormatted} label="Total size" />
        </View>

        <Text style={styles.description}>
          Ready to clean up? Swipe right to delete items and free up space on your device.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Cleaner')}
        >
          <Text style={styles.buttonText}>Start Cleaning →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <View style={statStyles.card}>
      <Text style={statStyles.value}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 24,
  },
  emoji: { fontSize: 64 },
  title: { fontSize: 28, fontWeight: '800', color: '#111827' },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    alignSelf: 'stretch',
  },
  description: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});

const statStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 4,
  },
  value: { fontSize: 28, fontWeight: '800', color: '#111827' },
  label: { fontSize: 13, color: '#6B7280' },
});
