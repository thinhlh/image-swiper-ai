import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PermissionGate } from '../components/PermissionGate';
import { usePermissions } from '../hooks/usePermissions';
import type { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { status, canAskAgain, requestPermission } = usePermissions();

  const handleGrant = async () => {
    await requestPermission();
    navigation.replace('Overview');
  };

  if (status === 'denied' && !canAskAgain) {
    return (
      <SafeAreaView style={styles.safe}>
        <PermissionGate />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.emoji}>🧹</Text>
        <Text style={styles.title}>Image Cleaner</Text>
        <Text style={styles.subtitle}>
          Quickly triage your photo library. Swipe right to delete, swipe left to keep.
        </Text>

        <View style={styles.features}>
          <FeatureRow emoji="👉" text="Swipe right to delete (sent to Recently Deleted)" />
          <FeatureRow emoji="👈" text="Swipe left to keep and go to the next item" />
          <FeatureRow emoji="📸" text="Works with photos and videos" />
          <FeatureRow emoji="🔒" text="Everything stays on your device" />
        </View>

        <Text style={styles.note}>
          Items deleted go to your iOS Recently Deleted album and are recoverable for 30 days.
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleGrant}>
          <Text style={styles.buttonText}>Grant Access to Photos</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function FeatureRow({ emoji, text }: { emoji: string; text: string }) {
  return (
    <View style={featureStyles.row}>
      <Text style={featureStyles.emoji}>{emoji}</Text>
      <Text style={featureStyles.text}>{text}</Text>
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
    gap: 20,
  },
  emoji: { fontSize: 72 },
  title: { fontSize: 32, fontWeight: '800', color: '#111827' },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  features: {
    alignSelf: 'stretch',
    gap: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 20,
  },
  note: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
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

const featureStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  emoji: { fontSize: 20 },
  text: { flex: 1, fontSize: 14, color: '#374151', lineHeight: 20 },
});
