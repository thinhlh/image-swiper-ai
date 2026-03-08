import { Dimensions } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { SwipeDirection } from '../types/gesture';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.35;
const VELOCITY_THRESHOLD = 800;
const MAX_ROTATION_DEG = 15;

interface UseSwipeGestureOptions {
  onSwipeComplete: (direction: SwipeDirection) => void;
}

export function useSwipeGesture({ onSwipeComplete }: UseSwipeGestureOptions) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const cardRotation = useSharedValue(0);
  const actionOpacity = useSharedValue(0);

  const gesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-15, 15])
    .onUpdate((event) => {
      'worklet';
      translateX.value = event.translationX;
      translateY.value = event.translationY * 0.3;
      cardRotation.value = (event.translationX / SCREEN_WIDTH) * MAX_ROTATION_DEG;
      actionOpacity.value = Math.min(
        1,
        Math.abs(event.translationX) / (SCREEN_WIDTH * 0.4)
      );
    })
    .onEnd((event) => {
      'worklet';
      const isCommitted =
        Math.abs(event.translationX) > SWIPE_THRESHOLD ||
        Math.abs(event.velocityX) > VELOCITY_THRESHOLD;

      if (isCommitted) {
        const direction = event.translationX > 0 ? 1 : -1;
        translateX.value = withTiming(direction * SCREEN_WIDTH * 1.5, { duration: 250 });
        translateY.value = withTiming(event.translationY * 2, { duration: 250 });
        runOnJS(onSwipeComplete)(direction > 0 ? 'right' : 'left');
      } else {
        translateX.value = withSpring(0, { damping: 20, stiffness: 200 });
        translateY.value = withSpring(0, { damping: 20, stiffness: 200 });
        cardRotation.value = withSpring(0, { damping: 20, stiffness: 200 });
        actionOpacity.value = withSpring(0, { damping: 20, stiffness: 200 });
      }
    });

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${cardRotation.value}deg` },
    ],
  }));

  const deleteHintStyle = useAnimatedStyle(() => ({
    opacity: translateX.value > 0 ? actionOpacity.value : 0,
  }));

  const keepHintStyle = useAnimatedStyle(() => ({
    opacity: translateX.value < 0 ? actionOpacity.value : 0,
  }));

  return { gesture, animatedCardStyle, deleteHintStyle, keepHintStyle };
}
