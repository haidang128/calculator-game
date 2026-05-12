import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Pressable, SafeAreaView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { getLevelConfig } from '@/constants/levels';
import { useGameEngine } from '@/hooks/use-game-engine';
import { useGameStore } from '@/store/game-store';
import NumberPad from '@/components/game/NumberPad';
import TimerRing from '@/components/game/TimerRing';
import HeartsDisplay from '@/components/game/HeartsDisplay';
import QuestionDisplay from '@/components/game/QuestionDisplay';
import FeedbackOverlay from '@/components/game/FeedbackOverlay';
import { C, Spacing, Radius, MAX_CONTENT_WIDTH } from '@/constants/theme';

export default function GameScreen() {
  const { level: levelParam } = useLocalSearchParams<{ level: string }>();
  const levelNum = parseInt(levelParam ?? '1', 10);
  const config = getLevelConfig(levelNum);

  const { completeLevel } = useGameStore();
  const engine = useGameEngine(config);

  useEffect(() => {
    engine.onStart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (engine.phase === 'complete' || engine.phase === 'gameover') {
      if (engine.phase === 'complete') {
        completeLevel(levelNum, engine.score);
      }
      router.replace({
        pathname: '/game/result',
        params: {
          level: levelNum,
          score: engine.score,
          phase: engine.phase,
          results: JSON.stringify(engine.results),
          questionsPerRound: config.questionsPerRound,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine.phase]);

  const lastCorrectResult =
    engine.feedback === 'correct' ? engine.results[engine.results.length - 1] : undefined;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.inner}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerBtn}>
          <MaterialIcons name="arrow-back" size={22} color={C.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>MATH BLITZ</Text>
        <View style={styles.headerBtn} />
      </View>

      {/* ── HUD: hearts / level label / score ── */}
      <View style={styles.hud}>
        <HeartsDisplay lives={engine.lives} />
        <Text style={styles.levelLabel}>LEVEL {levelNum}</Text>
        <View style={styles.scorePill}>
          <Text style={styles.scoreText}>{engine.score}</Text>
        </View>
      </View>

      {/* ── Timer ring (or countdown) ── */}
      <View style={styles.timerSection}>
        {engine.phase === 'countdown' ? (
          <View style={styles.countdownWrapper}>
            <Text style={styles.countdownNumber}>{engine.countdownSeconds}</Text>
            <Text style={styles.countdownLabel}>GET READY</Text>
          </View>
        ) : (
          <TimerRing
            timerProgress={engine.timerProgress}
            timerSeconds={engine.timerSeconds}
          />
        )}
      </View>

      {/* ── Question card — fills all remaining space ── */}
      <View style={styles.arena}>
        <QuestionDisplay
          question={engine.currentQuestion}
          currentInput={engine.currentInput}
          feedback={engine.feedback}
          questionNumber={engine.questionNumber}
          totalQuestions={engine.totalQuestions}
        />
      </View>

      {/* ── Number pad ── */}
      <NumberPad
        onDigit={engine.onDigit}
        onBackspace={engine.onBackspace}
        onSubmit={engine.onSubmit}
        disabled={engine.phase !== 'playing'}
        hasInput={engine.currentInput.length > 0}
      />

      {/* ── Feedback flash ── */}
      <FeedbackOverlay
        feedback={engine.feedback}
        pointsEarned={lastCorrectResult?.pointsEarned}
      />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.background },
  inner: { flex: 1, width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.outlineVariant,
  },
  headerBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
  },
  headerTitle: {
    fontFamily: 'Lexend_900Black',
    fontSize: 18,
    color: C.primary,
    letterSpacing: -0.3,
  },

  // Hearts | LEVEL N | Score
  hud: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.containerMargin,
    paddingVertical: Spacing.sm,
    backgroundColor: C.surface,
  },
  levelLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: C.onSurfaceVariant,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  scorePill: {
    backgroundColor: C.primaryContainer,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.full,
    minWidth: 56,
    alignItems: 'center',
  },
  scoreText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 16,
    color: C.onPrimaryContainer,
  },

  // Timer section — fixed height, centered
  timerSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: C.background,
  },
  countdownWrapper: { alignItems: 'center' },
  countdownNumber: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 64,
    lineHeight: 72,
    color: C.primary,
  },
  countdownLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: C.onSurfaceVariant,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  // Flex-fill: QuestionDisplay expands to fill whatever is left
  arena: {
    flex: 1,
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: Spacing.sm,
  },
});
