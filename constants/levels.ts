import { LevelConfig } from '@/types/game';

const makeLevels = (
  start: number,
  count: number,
  partial: Omit<LevelConfig, 'level' | 'livesPerRound'>,
): LevelConfig[] =>
  Array.from({ length: count }, (_, i) => ({
    ...partial,
    level: start + i,
    livesPerRound: 3 as const,
  }));

export const TIERS: LevelConfig[] = [
  // ── Tier 1 (1–5): Addition only, small numbers ──────────────────────────
  ...makeLevels(1, 5, {
    operators: ['+'],
    maxOperand: 20,
    timeLimitSeconds: 30,
    questionsPerRound: 5,
  }),

  // ── Tier 2 (6–10): Addition + Subtraction, up to 30 ────────────────────
  ...makeLevels(6, 5, {
    operators: ['+', '-'],
    maxOperand: 30,
    timeLimitSeconds: 25,
    questionsPerRound: 8,
  }),

  // ── Tier 3 (11–15): + Multiplication (1-digit × 1-digit) ────────────────
  ...makeLevels(11, 5, {
    operators: ['+', '-', '*'],
    maxOperand: 12,
    timeLimitSeconds: 20,
    questionsPerRound: 8,
  }),

  // ── Tier 4 (16–20): All four operations, 1-digit range ──────────────────
  ...makeLevels(16, 5, {
    operators: ['+', '-', '*', '/'],
    maxOperand: 12,
    timeLimitSeconds: 15,
    questionsPerRound: 10,
  }),

  // ── Tier 5 (21–25): Double digits — addition & subtraction up to 99 ─────
  ...makeLevels(21, 5, {
    operators: ['+', '-'],
    maxOperand: 99,
    minOperand: 20,
    timeLimitSeconds: 20,
    questionsPerRound: 10,
  }),

  // ── Tier 6 (26–30): 2-digit × 1-digit multiplication introduced ─────────
  ...makeLevels(26, 5, {
    operators: ['+', '-', '*'],
    maxOperand: 99,
    minOperand: 20,
    maxOperandB: 9,        // multiplier capped at 9
    timeLimitSeconds: 18,
    questionsPerRound: 10,
  }),

  // ── Tier 7 (31–35): All ops, 2-digit range, harder division ─────────────
  ...makeLevels(31, 5, {
    operators: ['+', '-', '*', '/'],
    maxOperand: 99,
    minOperand: 10,
    maxOperandB: 12,       // multiplier / divisor up to 12
    timeLimitSeconds: 15,
    questionsPerRound: 12,
  }),

  // ── Tier 8 (36–40): 3-digit expert ───────────────────────────────────────
  ...makeLevels(36, 5, {
    operators: ['+', '-', '*'],
    maxOperand: 200,
    minOperand: 100,       // operands are always 3-digit
    maxOperandB: 19,       // multiplier up to 19 → e.g. 150 × 17 = 2550
    timeLimitSeconds: 12,
    questionsPerRound: 12,
  }),
];

export function getLevelConfig(level: number): LevelConfig {
  if (level >= 1 && level <= TIERS.length) return TIERS[level - 1];
  // Beyond level 40: escalate further
  return {
    level,
    operators: ['+', '-', '*', '/'],
    maxOperand: 500,
    minOperand: 200,
    maxOperandB: 25,
    timeLimitSeconds: 10,
    questionsPerRound: 15,
    livesPerRound: 3,
  };
}

export const TOTAL_LEVELS = TIERS.length; // 40
