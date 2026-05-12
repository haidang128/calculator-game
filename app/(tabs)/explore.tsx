import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useGameStore } from '@/store/game-store';
import { TIERS } from '@/constants/levels';
import { C, Spacing, Radius, Typography, MAX_CONTENT_WIDTH } from '@/constants/theme';

export default function StatsScreen() {
  const { state } = useGameStore();
  const { progress } = state;

  const completedLevels = Object.entries(progress.levels)
    .filter(([, lp]) => lp.completed)
    .map(([lvl, lp]) => ({ level: parseInt(lvl), ...lp }));

  const totalAttempts = Object.values(progress.levels).reduce((a, l) => a + l.attempts, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MATH BLITZ</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>YOUR STATS</Text>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <MaterialIcons name="check-circle" size={32} color={C.secondary} />
            <Text style={styles.statValue}>{completedLevels.length}</Text>
            <Text style={styles.statLabel}>Levels Complete</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="emoji-events" size={32} color={C.primary} />
            <Text style={styles.statValue}>{progress.totalScore}</Text>
            <Text style={styles.statLabel}>Total Score</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="replay" size={32} color={C.tertiary} />
            <Text style={styles.statValue}>{totalAttempts}</Text>
            <Text style={styles.statLabel}>Total Attempts</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="bar-chart" size={32} color={C.error} />
            <Text style={styles.statValue}>{TIERS.length - completedLevels.length}</Text>
            <Text style={styles.statLabel}>Levels Remaining</Text>
          </View>
        </View>

        {completedLevels.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: Spacing.xl }]}>BEST SCORES</Text>
            <View style={styles.scoreList}>
              {completedLevels
                .sort((a, b) => b.highScore - a.highScore)
                .slice(0, 5)
                .map((lp) => (
                  <View key={lp.level} style={styles.scoreRow}>
                    <View style={styles.scoreLevelPill}>
                      <Text style={styles.scoreLevelText}>Lv {lp.level}</Text>
                    </View>
                    <View style={styles.scoreBar}>
                      <View
                        style={[
                          styles.scoreBarFill,
                          { width: `${Math.min(100, (lp.highScore / 1680) * 100)}%` },
                        ]}
                      />
                    </View>
                    <Text style={styles.scoreValue}>{lp.highScore}</Text>
                  </View>
                ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.background },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.outlineVariant,
  },
  headerTitle: {
    fontFamily: 'Lexend_900Black',
    fontSize: 20,
    color: C.primary,
  },
  content: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center', padding: Spacing.containerMargin, paddingBottom: 100 },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    letterSpacing: 0.7,
    color: C.onSurface,
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
  },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  statCard: {
    flex: 1,
    minWidth: '40%',
    backgroundColor: C.surfaceContainerLow,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: C.outlineVariant,
  },
  statValue: { ...Typography.headlineMd, color: C.onSurface },
  statLabel: { ...Typography.labelSm, color: C.onSurfaceVariant, textAlign: 'center' },
  scoreList: { gap: Spacing.sm },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: C.surfaceContainerLow,
    borderRadius: Radius.DEFAULT,
    padding: Spacing.sm,
    borderWidth: 1,
    borderColor: C.outlineVariant,
  },
  scoreLevelPill: {
    backgroundColor: C.primaryFixed,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    minWidth: 52,
    alignItems: 'center',
  },
  scoreLevelText: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: C.onPrimaryFixed },
  scoreBar: {
    flex: 1,
    height: 8,
    backgroundColor: C.surfaceContainerHighest,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    backgroundColor: C.primary,
    borderRadius: Radius.full,
  },
  scoreValue: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 14,
    color: C.primary,
    minWidth: 40,
    textAlign: 'right',
  },
});
