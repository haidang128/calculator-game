import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { TIERS } from '@/constants/levels';
import { useGameStore } from '@/store/game-store';
import LevelCard from '@/components/level-select/LevelCard';
import { C, Spacing, Radius, MAX_CONTENT_WIDTH } from '@/constants/theme';

const OPERATOR_TIERS = [
  { icon: 'add' as const,           label: 'Addition',           desc: 'Lv 1–5   · up to 20',          unlockAt: 0  },
  { icon: 'remove' as const,        label: 'Subtraction',        desc: 'Lv 6–10  · up to 30',          unlockAt: 5  },
  { icon: 'close' as const,         label: 'Multiplication',     desc: 'Lv 11–15 · 1-digit × 1-digit', unlockAt: 10 },
  { icon: 'drag-handle' as const,   label: 'Division',           desc: 'Lv 16–20 · all 4 ops',         unlockAt: 15 },
  { icon: 'trending-up' as const,   label: 'Double Digits',      desc: 'Lv 21–25 · +/− up to 99',      unlockAt: 20 },
  { icon: 'speed' as const,         label: '2-Digit × 1-Digit',  desc: 'Lv 26–30 · e.g. 84 × 7',       unlockAt: 25 },
  { icon: 'apps' as const,          label: 'All Ops Hard',       desc: 'Lv 31–35 · 2-digit full mix',   unlockAt: 30 },
  { icon: 'whatshot' as const,      label: '3-Digit Expert',     desc: 'Lv 36–40 · e.g. 176 + 248',    unlockAt: 35 },
];

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export default function LevelSelectScreen() {
  const { state } = useGameStore();
  const { progress } = state;

  const levels = TIERS;
  const completedCount = Object.values(progress.levels).filter((l) => l.completed).length;
  const totalLevels = levels.length;
  const progressPct = totalLevels > 0 ? completedCount / totalLevels : 0;
  const firstLockedLevel = completedCount + 1;

  const rows = chunkArray(levels, 3);

  return (
    <SafeAreaView style={styles.safe}>
      {/* App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>MATH BLITZ</Text>
        <Text style={styles.appBarSubtitle}>Train your brain</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>CAMPAIGN PROGRESS</Text>
            <Text style={styles.progressCount}>
              {completedCount} / {totalLevels} Levels Complete
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPct * 100}%` }]} />
          </View>
        </View>

        {/* Level Grid */}
        <Text style={styles.gridTitle}>LEVELS</Text>
        <View style={styles.grid}>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.gridRow}>
              {row.map((item) => {
                const lvlProgress = progress.levels[item.level];
                const isCompleted = lvlProgress?.completed ?? false;
                const isCurrent = item.level === firstLockedLevel && !isCompleted;
                const isLocked = item.level > firstLockedLevel && !isCompleted;
                return (
                  <View key={item.level} style={styles.cardCell}>
                    <LevelCard
                      config={item}
                      progress={lvlProgress}
                      isLocked={isLocked}
                      isCurrent={isCurrent}
                      onPress={() => router.push(`/game/${item.level}` as any)}
                    />
                  </View>
                );
              })}
              {/* Fill empty cells so last row aligns left */}
              {row.length < 3 &&
                Array.from({ length: 3 - row.length }).map((_, i) => (
                  <View key={`empty-${i}`} style={styles.cardCell} />
                ))}
            </View>
          ))}
        </View>

        {/* Challenge Tiers */}
        <View style={styles.tiersCard}>
          <Text style={styles.tiersTitle}>CHALLENGE TIERS</Text>
          {OPERATOR_TIERS.map((tier) => {
            const unlocked = completedCount >= tier.unlockAt;
            return (
              <View key={tier.label} style={styles.tierRow}>
                <View style={[styles.tierIcon, !unlocked && styles.tierIconLocked]}>
                  <MaterialIcons
                    name={tier.icon}
                    size={20}
                    color={unlocked ? C.primary : C.outline}
                  />
                </View>
                <View style={styles.tierText}>
                  <Text style={[styles.tierLabel, !unlocked && styles.tierLabelLocked]}>
                    {tier.label}
                  </Text>
                  <Text style={styles.tierDesc}>{tier.desc}</Text>
                </View>
                {!unlocked && (
                  <MaterialIcons name="lock" size={16} color={C.outline} style={styles.tierLock} />
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.background },

  appBar: {
    alignItems: 'center',
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.outlineVariant,
    gap: 2,
  },
  appBarTitle: {
    fontFamily: 'Lexend_900Black',
    fontSize: 20,
    color: C.primary,
    letterSpacing: -0.5,
  },
  appBarSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: C.onSurfaceVariant,
  },

  scroll: { flex: 1 },
  scrollContent: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: Spacing.lg,
    paddingBottom: 120,
  },

  progressCard: {
    backgroundColor: C.surfaceContainerLow,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: C.outlineVariant,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.7,
    color: C.onSurface,
    textTransform: 'uppercase',
  },
  progressCount: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: C.primary,
  },
  progressTrack: {
    height: 10,
    backgroundColor: C.surfaceContainerHighest,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: C.primary,
    borderRadius: Radius.full,
  },

  gridTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.7,
    color: C.onSurface,
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
  },
  grid: { gap: Spacing.sm },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  cardCell: { flex: 1 },

  tiersCard: {
    backgroundColor: C.surfaceContainerLow,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginTop: Spacing.xl,
    borderWidth: 1,
    borderColor: C.outlineVariant,
    gap: Spacing.sm,
  },
  tiersTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.7,
    color: C.onSurface,
    textTransform: 'uppercase',
    marginBottom: Spacing.xs,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  tierIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.DEFAULT,
    backgroundColor: `${C.primary}1A`,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  tierIconLocked: { backgroundColor: C.surfaceContainerHighest },
  tierText: { flex: 1 },
  tierLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: C.onSurface,
  },
  tierLabelLocked: { color: C.onSurfaceVariant },
  tierDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: C.onSurfaceVariant,
    marginTop: 1,
  },
  tierLock: { flexShrink: 0 },
});
