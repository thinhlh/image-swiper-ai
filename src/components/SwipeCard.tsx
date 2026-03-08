import React, { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedReaction, runOnJS } from 'react-native-reanimated';
import { useSharedValue } from 'react-native-reanimated';
import { ActionHint } from './ActionHint';
import { MediaPreview } from './MediaPreview';
import { useSwipeGesture } from '../hooks/useSwipeGesture';
import type { MediaAsset } from '../types/media';
import type { SwipeDirection } from '../types/gesture';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.7;

interface SwipeCardProps {
  asset: MediaAsset;
  onSwipeLeft: () => void;
  onSwipeRight: () => Promise<void>;
}

export function SwipeCard({ asset, onSwipeLeft, onSwipeRight }: SwipeCardProps) {
  const [isSwiping, setIsSwiping] = useState(false);

  const handleSwipeComplete = async (direction: SwipeDirection) => {
    if (direction === 'right') {
      await onSwipeRight();
    } else {
      onSwipeLeft();
    }
  };

  const { gesture, animatedCardStyle, deleteHintStyle, keepHintStyle } = useSwipeGesture({
    onSwipeComplete: handleSwipeComplete,
  });

  return (
    <View style={styles.container}>
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.card, animatedCardStyle]}>
          <ActionHint
            label="DELETE"
            color="#EF4444"
            style={deleteHintStyle}
            position="right"
          />
          <ActionHint
            label="KEEP"
            color="#22C55E"
            style={keepHintStyle}
            position="left"
          />
          <MediaPreview asset={asset} isSwiping={isSwiping} />
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
});
