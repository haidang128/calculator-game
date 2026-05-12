import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useDerivedValue,
  interpolateColor,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { C } from '@/constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface TimerRingProps {
  timerProgress: SharedValue<number>;
  timerSeconds: number;
}

const RADIUS = 40;
const STROKE = 6;
const SIZE = (RADIUS + STROKE) * 2; // 92
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~251.3

export default function TimerRing({ timerProgress, timerSeconds }: TimerRingProps) {
  const strokeColor = useDerivedValue(() =>
    interpolateColor(
      timerProgress.value,
      [0, 0.25, 0.5, 1],
      [C.error, C.tertiary, C.tertiary, C.primary],
    ),
  );

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - timerProgress.value),
    stroke: strokeColor.value,
  }));

  return (
    <View style={[styles.container, { width: SIZE, height: SIZE }]}>
      <Svg width={SIZE} height={SIZE} style={StyleSheet.absoluteFill}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={C.surfaceContainerHighest}
          strokeWidth={STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          animatedProps={animatedProps}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <Text style={styles.seconds}>{timerSeconds}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  seconds: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 28,
    lineHeight: 34,
    color: C.onSurface,
    textAlign: 'center',
  },
});
