import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

interface ActionHintProps {
  label: string;
  color: string;
  style: AnimatedStyle<ViewStyle>;
  position: 'left' | 'right';
}

export function ActionHint({ label, color, style, position }: ActionHintProps) {
  return (
    <Animated.View
      style={[
        styles.base,
        position === 'left' ? styles.left : styles.right,
        { borderColor: color },
        style,
      ]}
    >
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    position: 'absolute',
    top: 40,
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    zIndex: 10,
  },
  left: {
    left: 20,
    transform: [{ rotate: '-15deg' }],
  },
  right: {
    right: 20,
    transform: [{ rotate: '15deg' }],
  },
  label: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
