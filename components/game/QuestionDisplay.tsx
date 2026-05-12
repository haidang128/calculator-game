import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Animated } from 'react-native';
import { C, Spacing, Radius } from '@/constants/theme';
import { FeedbackType, Question } from '@/types/game';
import { formatOperator } from '@/lib/question-generator';

interface QuestionDisplayProps {
  question: Question | null;
  currentInput: string;
  feedback: FeedbackType;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuestionDisplay({
  question,
  currentInput,
  feedback,
  questionNumber,
  totalQuestions,
}: QuestionDisplayProps) {
  const cursorOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(cursorOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(cursorOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [cursorOpacity]);

  if (!question) return null;

  const equationStr = `${question.operandA} ${formatOperator(question.operator)} ${question.operandB} =`;

  const answerBorderColor =
    feedback === 'correct' ? C.secondary :
    (feedback === 'wrong' || feedback === 'timeout') ? C.error :
    C.primary;

  return (
    <View style={styles.card}>
      {/* Question counter */}
      <Text style={styles.counter}>
        Question {questionNumber} of {totalQuestions}
      </Text>

      {/* Equation */}
      <Text style={styles.equation}>{equationStr}</Text>

      {/* Answer input box */}
      <View style={[styles.answerBox, { borderColor: answerBorderColor }]}>
        {currentInput !== '' ? (
          <Text style={[styles.answerText, { color: answerBorderColor }]}>
            {currentInput}
          </Text>
        ) : (
          <Animated.View style={[styles.cursor, { opacity: cursorOpacity, backgroundColor: C.primary }]} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: C.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: C.outlineVariant,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    justifyContent: 'center',
    gap: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  counter: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: C.onSurfaceVariant,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  equation: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 36,
    lineHeight: 44,
    color: C.onSurface,
    textAlign: 'center',
  },
  answerBox: {
    height: 72,
    backgroundColor: C.surfaceContainerLow,
    borderWidth: 2,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 44,
    lineHeight: 52,
    textAlign: 'center',
  },
  cursor: {
    width: 3,
    height: 40,
    borderRadius: 2,
  },
});
