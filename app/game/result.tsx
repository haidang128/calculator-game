import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { C, Spacing, Radius, Typography, MAX_CONTENT_WIDTH } from '@/constants/theme';
import { getMaxScore, getStarRating } from '@/lib/scoring';
import { getLevelConfig } from '@/constants/levels';
import { QuestionResult } from '@/types/game';

export default function ResultScreen() {
  const params = useLocalSearchParams<{
    level: string;
    score: string;
    phase: string;
    results: string;
    questionsPerRound: string;
  }>();

  const levelNum = parseInt(params.level ?? '1', 10);
  const score = parseInt(params.score ?? '0', 10);
  const phase = params.phase ?? 'complete';
  const results: QuestionResult[] = params.results ? JSON.parse(params.results) : [];

  const config = getLevelConfig(levelNum);
  const maxScore = getMaxScore(levelNum, config.questionsPerRound);
  const stars = getStarRating(score, maxScore);
  const correctCount = results.filter((r) => r.correct).length;
  const avgTimeMs =
    results.length > 0
      ? results.reduce((acc, r) => acc + r.timeUsedMs, 0) / results.length
      : 0;
  const avgTimeSec = (avgTimeMs / 1000).toFixed(1);

  const isComplete = phase === 'complete';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.inner}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.replace('/(tabs)' as any)}
          style={styles.headerBtn}
        >
          <MaterialIcons name="arrow-back" size={24} color={C.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>MATH BLITZ</Text>
        <View style={styles.headerBtn} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Icon circle */}
        <View style={[styles.iconCircle, isComplete ? styles.iconCircleComplete : styles.iconCircleGameover]}>
          <MaterialIcons
            name={isComplete ? 'emoji-events' : 'sentiment-very-dissatisfied'}
            size={56}
            color={isComplete ? C.onSecondaryFixed : C.error}
          />
        </View>

        {/* Title */}
        <Text style={[styles.title, isComplete ? styles.titleComplete : styles.titleGameover]}>
          {isComplete ? 'Level Complete!' : 'Game Over'}
        </Text>

        {!isComplete && (
          <Text style={styles.subtitle}>
            You answered {correctCount} of {config.questionsPerRound} correctly
          </Text>
        )}

        {/* Stars (complete only) */}
        {isComplete && (
          <View style={styles.starsRow}>
            {Array.from({ length: 3 }, (_, i) => (
              <MaterialIcons
                key={i}
                name={i < stars ? 'star' : 'star-outline'}
                size={i === 1 ? 52 : 44}
                color={i < stars ? '#F59E0B' : C.outlineVariant}
                style={i === 1 ? { marginTop: -8 } : undefined}
              />
            ))}
          </View>
        )}

        {/* Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>CORRECT</Text>
            <Text style={[styles.statValue, { color: C.secondary }]}>
              {correctCount}/{config.questionsPerRound}
            </Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>SCORE</Text>
            <Text style={[styles.statValue, { color: C.primary }]}>{score}</Text>
          </View>
          {isComplete && (
            <>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>AVG TIME</Text>
                <Text style={[styles.statValue, { color: C.tertiary }]}>{avgTimeSec}s</Text>
              </View>
              <View style={[styles.statCard, styles.statCardBest]}>
                <Text style={[styles.statLabel, { color: C.onPrimaryContainer }]}>BEST SCORE</Text>
                <Text style={[styles.statValue, { color: C.primary }]}>{score}</Text>
              </View>
            </>
          )}
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          {isComplete ? (
            <>
              <Pressable
                style={[styles.btn, styles.btnPrimary]}
                onPress={() => router.replace(`/game/${levelNum + 1}` as any)}
              >
                <Text style={styles.btnPrimaryText}>Next Level</Text>
                <MaterialIcons name="arrow-forward" size={22} color={C.onPrimary} />
              </Pressable>
              <Pressable
                style={[styles.btn, styles.btnOutline]}
                onPress={() => router.replace(`/game/${levelNum}` as any)}
              >
                <MaterialIcons name="replay" size={22} color={C.primary} />
                <Text style={styles.btnOutlineText}>Play Again</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                style={[styles.btn, styles.btnDanger]}
                onPress={() => router.replace(`/game/${levelNum}` as any)}
              >
                <MaterialIcons name="replay" size={22} color={C.onError} />
                <Text style={styles.btnDangerText}>Try Again</Text>
              </Pressable>
              <Pressable
                style={[styles.btn, styles.btnOutline]}
                onPress={() => router.replace('/(tabs)' as any)}
              >
                <Text style={styles.btnOutlineText}>Choose Level</Text>
              </Pressable>
            </>
          )}
        </View>
      </ScrollView>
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
    paddingVertical: Spacing.md,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.outlineVariant,
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
  },
  headerTitle: {
    fontFamily: 'Lexend_900Black',
    fontSize: 20,
    color: C.primary,
  },

  content: {
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: Spacing.xl,
    paddingBottom: 48,
    alignItems: 'center',
    gap: Spacing.lg,
  },

  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  iconCircleComplete: {
    backgroundColor: C.secondaryFixed,
    shadowColor: C.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  iconCircleGameover: {
    backgroundColor: C.errorContainer,
  },

  title: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 32,
    lineHeight: 40,
    textAlign: 'center',
  },
  titleComplete: { color: C.primary },
  titleGameover: { color: C.onSurface },

  subtitle: {
    ...Typography.bodyLg,
    color: C.onSurfaceVariant,
    textAlign: 'center',
    marginTop: -Spacing.sm,
  },

  starsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    marginVertical: Spacing.sm,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    width: '100%',
  },
  statCard: {
    flex: 1,
    minWidth: '42%',
    backgroundColor: C.surfaceContainerLow,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: C.outlineVariant,
  },
  statCardBest: {
    backgroundColor: C.primaryContainer,
    borderColor: 'transparent',
  },
  statLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    letterSpacing: 0.8,
    color: C.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  statValue: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 28,
    lineHeight: 36,
  },

  buttons: {
    width: '100%',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  btn: {
    borderRadius: Radius.md,
    paddingVertical: 18,
    paddingHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  btnPrimary: {
    backgroundColor: C.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  btnPrimaryText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 18,
    color: C.onPrimary,
  },
  btnDanger: {
    backgroundColor: C.error,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  btnDangerText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 18,
    color: C.onError,
  },
  btnOutline: {
    borderWidth: 2,
    borderColor: C.primary,
    backgroundColor: 'transparent',
  },
  btnOutlineText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 18,
    color: C.primary,
  },
});
