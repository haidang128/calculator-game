import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { C } from '@/constants/theme';

interface HeartsDisplayProps {
  lives: number;
  maxLives?: number;
}

function Heart({ filled, shake }: { filled: boolean; shake: boolean }) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    if (shake) {
      translateX.value = withSequence(
        withTiming(-8, { duration: 55 }),
        withTiming(8, { duration: 55 }),
        withTiming(-6, { duration: 55 }),
        withTiming(0, { duration: 55 }),
      );
    }
  }, [shake, translateX]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View style={animStyle}>
      <MaterialIcons
        name={filled ? 'favorite' : 'favorite-border'}
        size={24}
        color={filled ? C.error : C.outlineVariant}
      />
    </Animated.View>
  );
}

export default function HeartsDisplay({ lives, maxLives = 3 }: HeartsDisplayProps) {
  const prevLives = useRef(lives);
  const lostIndex = useRef<number | null>(null);

  if (prevLives.current !== lives) {
    lostIndex.current = lives;
    prevLives.current = lives;
  }

  return (
    <View style={styles.row}>
      {Array.from({ length: maxLives }, (_, i) => (
        <Heart key={i} filled={i < lives} shake={i === lostIndex.current} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 2, alignItems: 'center' },
});
