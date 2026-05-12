import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LevelConfig } from '@/types/game';
import { LevelProgress } from '@/types/game';
import { C, Spacing, Radius } from '@/constants/theme';

interface LevelCardProps {
  config: LevelConfig;
  progress: LevelProgress | undefined;
  isLocked: boolean;
  isCurrent: boolean;
  onPress: () => void;
}

export default function LevelCard({
  config,
  progress,
  isLocked,
  isCurrent,
  onPress,
}: LevelCardProps) {
  const translateY = useSharedValue(0);
  const borderShadow = useSharedValue(4);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const handlePressIn = () => {
    if (isLocked) return;
    translateY.value = withSpring(2, { damping: 12, stiffness: 300 });
    borderShadow.value = withTiming(0, { duration: 100 });
  };
  const handlePressOut = () => {
    if (isLocked) return;
    translateY.value = withSpring(0, { damping: 12, stiffness: 300 });
    borderShadow.value = withTiming(4, { duration: 100 });
  };

  const stars = progress?.highScore
    ? progress.completed ? 3 : 0
    : 0;

  if (isLocked) {
    return (
      <View style={styles.lockedCard}>
        <MaterialIcons name="lock" size={32} color={C.outline} />
        <Text style={styles.lockedNum}>{config.level}</Text>
      </View>
    );
  }

  if (isCurrent) {
    return (
      <Animated.View style={[styles.fill, animStyle]}>
        <Pressable
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={styles.currentCard}
          accessibilityRole="button"
          accessibilityLabel={`Play level ${config.level}`}
        >
          <Text style={styles.currentNum}>{config.level}</Text>
          <Text style={styles.playLabel}>PLAY</Text>
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.fill, animStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.completedCard}
        accessibilityRole="button"
        accessibilityLabel={`Level ${config.level}, ${stars} stars`}
      >
        <Text style={styles.completedNum}>{config.level}</Text>
        <View style={styles.stars}>
          {Array.from({ length: 3 }, (_, i) => (
            <MaterialIcons
              key={i}
              name="star"
              size={14}
              color={i < stars ? C.secondaryFixedDim : C.outline}
            />
          ))}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  lockedCard: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: C.surfaceContainer,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: C.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.6,
    gap: 4,
  },
  lockedNum: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: C.outline,
  },
  currentCard: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: C.primaryContainer,
    borderRadius: Radius.md,
    borderBottomWidth: 4,
    borderBottomColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  currentNum: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 24,
    lineHeight: 32,
    color: C.onPrimaryContainer,
  },
  playLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: `${C.onPrimaryContainer}CC`,
    letterSpacing: 1,
  },
  completedCard: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: C.secondaryContainer,
    borderRadius: Radius.md,
    borderBottomWidth: 4,
    borderBottomColor: C.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  completedNum: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 24,
    lineHeight: 32,
    color: C.onSecondaryFixed,
  },
  stars: { flexDirection: 'row', gap: 2 },
});
