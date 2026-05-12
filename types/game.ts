export type MathOperator = '+' | '-' | '*' | '/';

export interface LevelConfig {
  level: number;
  operators: MathOperator[];
  maxOperand: number;
  minOperand?: number;   // lower bound for operands (default 1)
  maxOperandB?: number;  // upper bound for the second operand (multiplication / divisor cap)
  timeLimitSeconds: number;
  questionsPerRound: number;
  livesPerRound: 3;
}

export interface Question {
  id: string;
  operandA: number;
  operator: MathOperator;
  operandB: number;
  answer: number;
}

export interface QuestionResult {
  question: Question;
  userAnswer: number | null;
  correct: boolean;
  timeUsedMs: number;
  pointsEarned: number;
}

export type GamePhase =
  | 'idle'
  | 'countdown'
  | 'playing'
  | 'feedback'
  | 'gameover'
  | 'complete';

export type FeedbackType = 'correct' | 'wrong' | 'timeout' | null;

export interface GameSessionState {
  phase: GamePhase;
  feedback: FeedbackType;
  config: LevelConfig;
  questions: Question[];
  currentIndex: number;
  currentInput: string;
  lives: number;
  score: number;
  results: QuestionResult[];
  timerMs: number;
  countdownSeconds: number;
}

export interface LevelProgress {
  completed: boolean;
  highScore: number;
  attempts: number;
}

export interface SavedProgress {
  version: number;
  levels: Record<number, LevelProgress>;
  totalScore: number;
  lastPlayedLevel: number | null;
}
