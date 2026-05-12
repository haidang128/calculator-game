import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { FeedbackType } from '@/types/game';
import { C, Spacing, Radius } from '@/constants/theme';

interface FeedbackOverlayProps {
  feedback: FeedbackType;
  pointsEarned?: number;
}

export default function FeedbackOverlay({ feedback, pointsEarned }: FeedbackOverlayProps) {
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (feedback) {
      opacity.value = withSequence(
        withTiming(1, { duration: 80 }),
        withTiming(0.9, { duration: 160 }),
        withTiming(0, { duration: 160 }),
      );
    }
  }, [feedback, opacity]);

  const overlayStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  if (!feedback) return null;

  const isCorrect = feedback === 'correct';
  const bgColor = isCorrect
    ? 'rgba(0, 110, 47, 0.85)'
    : 'rgba(186, 26, 26, 0.85)';

  return (
    <Animated.View
      style={[styles.overlay, { backgroundColor: bgColor }, overlayStyle]}
      pointerEvents="none"
    >
      <View style={styles.iconWrapper}>
        <MaterialIcons
          name={isCorrect ? 'check-circle' : 'cancel'}
          size={120}
          color="#fff"
        />
      </View>
      {isCorrect && pointsEarned !== undefined && (
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsText}>+{pointsEarned} pts</Text>
        </View>
      )}
      {!isCorrect && (
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsText}>
            {feedback === 'timeout' ? 'Time Up!' : 'Wrong!'}
          </Text>
        </View>
      )}
      {isCorrect && (
        <>
          <Text style={styles.floatLabel}>SPEED BONUS</Text>
          <Text style={[styles.floatLabel, styles.floatLabelBottom]}>COMBO x2</Text>
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    borderRadius: Radius.md,
  },
  iconWrapper: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: Radius.full,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  pointsBadge: {
    backgroundColor: '#fff',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    transform: [{ translateY: 16 }],
  },
  pointsText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    lineHeight: 32,
    color: C.secondary,
  },
  floatLabel: {
    position: 'absolute',
    top: '20%',
    right: '15%',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  floatLabelBottom: {
    top: undefined,
    bottom: '25%',
    left: '15%',
    right: undefined,
  },
});
