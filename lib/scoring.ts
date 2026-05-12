function getTier(level: number): number {
  if (level <= 5) return 1;
  if (level <= 10) return 2;
  if (level <= 15) return 3;
  if (level <= 20) return 4;
  if (level <= 25) return 5;
  if (level <= 30) return 6;
  if (level <= 35) return 7;
  return 8;
}

const BASE_POINTS: Record<number, number> = {
  1: 10,
  2: 15,
  3: 20,
  4: 25,
  5: 35,
  6: 45,
  7: 55,
  8: 70,
};

export function calculatePoints(
  level: number,
  timeUsedMs: number,
  timeLimitMs: number,
): number {
  const base = BASE_POINTS[getTier(level)] ?? 70;
  const timeRatio = Math.max(0, 1 - timeUsedMs / timeLimitMs);
  const timeBonus = Math.floor(base * timeRatio);
  return base + timeBonus;
}

export function getMaxScore(level: number, questionsPerRound: number): number {
  const base = BASE_POINTS[getTier(level)] ?? 70;
  return base * 2 * questionsPerRound;
}

export function getStarRating(score: number, maxScore: number): 0 | 1 | 2 | 3 {
  if (maxScore === 0) return 0;
  const ratio = score / maxScore;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.6) return 2;
  if (ratio >= 0.3) return 1;
  return 0;
}
