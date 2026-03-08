import React, { useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { EmptyState } from '../components/EmptyState';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ProgressBar } from '../components/ProgressBar';
import { SwipeCard } from '../components/SwipeCard';
import { useMedia } from '../context/MediaContext';

export function CleanerScreen() {
  const navigation = useNavigation();
  const { assets, currentIndex, totalCount, isLoading, hasNextPage, advance } = useMedia();

  const currentAsset = assets[currentIndex];
  const isDone = !currentAsset && !isLoading && !hasNextPage;
  const isWaitingForPage = !currentAsset && isLoading;

  const handleSwipeLeft = useCallback(() => {
    advance('left');
  }, [advance]);

  const handleSwipeRight = useCallback(async () => {
    await advance('right');
  }, [advance]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Overview</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Clean Up</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ProgressBar current={currentIndex} total={totalCount} />

      <View style={styles.cardArea}>
        {isDone && <EmptyState />}
        {isWaitingForPage && <LoadingSpinner message="Loading more media..." />}
        {currentAsset && (
          <SwipeCard
            key={currentAsset.id}
            asset={currentAsset}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
          />
        )}
      </View>

      <View style={styles.hints}>
        <Text style={styles.hintText}>👈 Keep</Text>
        <Text style={styles.hintText}>Delete 👉</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: { padding: 4 },
  backText: { fontSize: 15, color: '#3B82F6' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },
  headerSpacer: { width: 60 },
  cardArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  hints: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  hintText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});
