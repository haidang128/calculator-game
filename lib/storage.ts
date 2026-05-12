import AsyncStorage from '@react-native-async-storage/async-storage';
import { LevelProgress, SavedProgress } from '@/types/game';
import { getStarRating, getMaxScore } from './scoring';
import { getLevelConfig } from '@/constants/levels';

const STORAGE_KEY = '@calculator_game/progress';
const SCHEMA_VERSION = 1;

const DEFAULT_PROGRESS: SavedProgress = {
  version: SCHEMA_VERSION,
  levels: {},
  totalScore: 0,
  lastPlayedLevel: null,
};

export async function loadProgress(): Promise<SavedProgress> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as SavedProgress;
    if (parsed.version !== SCHEMA_VERSION) {
      return { ...DEFAULT_PROGRESS };
    }
    return parsed;
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export async function saveProgress(progress: SavedProgress): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export async function updateLevelResult(
  level: number,
  score: number,
): Promise<SavedProgress> {
  const progress = await loadProgress();
  const existing: LevelProgress = progress.levels[level] ?? {
    completed: false,
    highScore: 0,
    attempts: 0,
  };

  const config = getLevelConfig(level);
  const maxScore = getMaxScore(level, config.questionsPerRound);
  const stars = getStarRating(score, maxScore);
  const isNewHighScore = score > existing.highScore;

  progress.levels[level] = {
    completed: stars > 0,
    highScore: isNewHighScore ? score : existing.highScore,
    attempts: existing.attempts + 1,
  };

  if (isNewHighScore) {
    progress.totalScore += score - existing.highScore;
  }
  progress.lastPlayedLevel = level;

  await saveProgress(progress);
  return progress;
}

export async function resetProgress(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
