import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { C, Spacing, Radius } from '@/constants/theme';

interface NumberPadProps {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
  disabled?: boolean;
  hasInput: boolean;
}

const ROWS = [
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
  ['⌫', '0', '✓'],
];

// Pure green as per design spec, not the theme secondaryContainer
const SUBMIT_GREEN = '#22C55E';
const SUBMIT_GREEN_DARK = '#15803D';
const SUBMIT_DISABLED = C.surfaceContainerHigh;

function PadKey({
  label,
  onPress,
  variant,
  disabled,
}: {
  label: string;
  onPress: () => void;
  variant: 'number' | 'backspace' | 'submit';
  disabled?: boolean;
}) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.92, { damping: 15, stiffness: 400 });
    if (!disabled) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  const bg =
    variant === 'submit'
      ? disabled ? SUBMIT_DISABLED : SUBMIT_GREEN
      : variant === 'backspace'
      ? C.errorContainer
      : C.surfaceContainerLowest;

  return (
    <Animated.View style={[styles.keyWrapper, animStyle]}>
      <Pressable
        onPress={disabled ? undefined : onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.key,
          { backgroundColor: bg },
          variant === 'number' && styles.keyBorder,
        ]}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        {label === '⌫' ? (
          <MaterialIcons name="backspace" size={22} color={C.onErrorContainer} />
        ) : label === '✓' ? (
          <MaterialIcons
            name="check"
            size={26}
            color={disabled ? C.outline : '#ffffff'}
          />
        ) : (
          <Text style={[styles.keyText, variant === 'number' && styles.keyTextNumber]}>
            {label}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function NumberPad({
  onDigit,
  onBackspace,
  onSubmit,
  disabled,
  hasInput,
}: NumberPadProps) {
  return (
    <View style={styles.tray}>
      <View style={styles.grid}>
        {ROWS.map((row, ri) => (
          <View key={ri} style={styles.row}>
            {row.map((label) => {
              let variant: 'number' | 'backspace' | 'submit' = 'number';
              let handler = () => onDigit(label);
              if (label === '⌫') { variant = 'backspace'; handler = onBackspace; }
              if (label === '✓') { variant = 'submit'; handler = onSubmit; }
              return (
                <PadKey
                  key={label}
                  label={label}
                  onPress={handler}
                  variant={variant}
                  disabled={disabled || (label === '✓' && !hasInput)}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tray: {
    backgroundColor: C.surfaceContainerHigh,
    borderTopLeftRadius: Radius.tray,
    borderTopRightRadius: Radius.tray,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: C.outlineVariant,
  },
  grid: { gap: Spacing.sm },
  row: { flexDirection: 'row', gap: Spacing.sm },
  keyWrapper: { flex: 1 },
  key: {
    height: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  keyBorder: {
    borderWidth: 1,
    borderColor: C.outlineVariant,
  },
  keyText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 22,
    color: C.onSurface,
  },
  keyTextNumber: {
    color: C.onSurface,
  },
});
