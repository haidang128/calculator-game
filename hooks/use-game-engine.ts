import { useCallback, useEffect, useRef, useState, useReducer } from 'react';
import {
  cancelAnimation,
  runOnJS,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { LevelConfig, GamePhase, FeedbackType, Question, QuestionResult } from '@/types/game';
import { generateQuestions } from '@/lib/question-generator';
import { calculatePoints } from '@/lib/scoring';

interface EngineState {
  phase: GamePhase;
  feedback: FeedbackType;
  questions: Question[];
  currentIndex: number;
  currentInput: string;
  lives: number;
  score: number;
  results: QuestionResult[];
  countdownSeconds: number;
  questionStartMs: number;
}

type EngineAction =
  | { type: 'START_COUNTDOWN' }
  | { type: 'TICK_COUNTDOWN' }
  | { type: 'START_PLAYING' }
  | { type: 'DIGIT'; digit: string }
  | { type: 'BACKSPACE' }
  | { type: 'SUBMIT'; timeUsedMs: number }
  | { type: 'TIMEOUT'; timeUsedMs: number }
  | { type: 'ADVANCE' }
  | { type: 'RETRY' };

function buildInitialState(config: LevelConfig): EngineState {
  return {
    phase: 'idle',
    feedback: null,
    questions: [],
    currentIndex: 0,
    currentInput: '',
    lives: config.livesPerRound,
    score: 0,
    results: [],
    countdownSeconds: 3,
    questionStartMs: 0,
  };
}

function engineReducer(state: EngineState, action: EngineAction, config: LevelConfig): EngineState {
  switch (action.type) {
    case 'START_COUNTDOWN':
      return {
        ...buildInitialState(config),
        phase: 'countdown',
        questions: generateQuestions(config),
        countdownSeconds: 3,
      };

    case 'TICK_COUNTDOWN':
      return state.countdownSeconds > 1
        ? { ...state, countdownSeconds: state.countdownSeconds - 1 }
        : state;

    case 'START_PLAYING':
      return { ...state, phase: 'playing', currentInput: '', questionStartMs: Date.now() };

    case 'DIGIT': {
      if (state.phase !== 'playing') return state;
      const next = state.currentInput + action.digit;
      if (next.length > 5) return state;
      return { ...state, currentInput: next };
    }

    case 'BACKSPACE':
      if (state.phase !== 'playing') return state;
      return { ...state, currentInput: state.currentInput.slice(0, -1) };

    case 'SUBMIT': {
      if (state.phase !== 'playing' || state.currentInput === '') return state;
      const q = state.questions[state.currentIndex];
      const userAnswer = parseInt(state.currentInput, 10);
      const correct = userAnswer === q.answer;
      const points = correct
        ? calculatePoints(config.level, action.timeUsedMs, config.timeLimitSeconds * 1000)
        : 0;
      const result: QuestionResult = {
        question: q,
        userAnswer,
        correct,
        timeUsedMs: action.timeUsedMs,
        pointsEarned: points,
      };
      return {
        ...state,
        phase: 'feedback',
        feedback: correct ? 'correct' : 'wrong',
        lives: correct ? state.lives : state.lives - 1,
        score: state.score + points,
        results: [...state.results, result],
        currentInput: '',
      };
    }

    case 'TIMEOUT': {
      if (state.phase !== 'playing') return state;
      const q = state.questions[state.currentIndex];
      const result: QuestionResult = {
        question: q,
        userAnswer: null,
        correct: false,
        timeUsedMs: action.timeUsedMs,
        pointsEarned: 0,
      };
      return {
        ...state,
        phase: 'feedback',
        feedback: 'timeout',
        lives: state.lives - 1,
        results: [...state.results, result],
        currentInput: '',
      };
    }

    case 'ADVANCE': {
      if (state.phase !== 'feedback') return state;
      if (state.lives <= 0) return { ...state, phase: 'gameover', feedback: null };
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) return { ...state, phase: 'complete', feedback: null };
      return {
        ...state,
        phase: 'playing',
        feedback: null,
        currentIndex: nextIndex,
        currentInput: '',
        questionStartMs: Date.now(),
      };
    }

    case 'RETRY':
      return {
        ...buildInitialState(config),
        phase: 'countdown',
        questions: generateQuestions(config),
        countdownSeconds: 3,
      };

    default:
      return state;
  }
}

export interface UseGameEngineReturn {
  phase: GamePhase;
  feedback: FeedbackType;
  currentQuestion: Question | null;
  currentInput: string;
  lives: number;
  score: number;
  questionNumber: number;
  totalQuestions: number;
  timerProgress: SharedValue<number>;
  timerSeconds: number;
  countdownSeconds: number;
  results: QuestionResult[];
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
  onRetry: () => void;
  onStart: () => void;
}

export function useGameEngine(config: LevelConfig): UseGameEngineReturn {
  const timerProgress = useSharedValue(1);
  const timerSecondsRef = useRef(config.timeLimitSeconds);
  const [timerSeconds, setTimerSeconds] = useState(config.timeLimitSeconds);

  const [state, dispatch] = useReducer(
    (s: EngineState, a: EngineAction) => engineReducer(s, a, config),
    config,
    buildInitialState,
  );

  const handleTimeout = useCallback(() => {
    dispatch({ type: 'TIMEOUT', timeUsedMs: config.timeLimitSeconds * 1000 });
  }, [config.timeLimitSeconds]);

  // Start/restart per-question timer when entering 'playing' or advancing question
  useEffect(() => {
    if (state.phase === 'playing') {
      timerSecondsRef.current = config.timeLimitSeconds;
      setTimerSeconds(config.timeLimitSeconds);
      timerProgress.value = 1;
      timerProgress.value = withTiming(0, {
        duration: config.timeLimitSeconds * 1000,
        easing: Easing.linear,
      }, (finished) => {
        if (finished) runOnJS(handleTimeout)();
      });
    } else {
      cancelAnimation(timerProgress);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase, state.currentIndex]);

  // Countdown 3-2-1
  useEffect(() => {
    if (state.phase !== 'countdown') return;
    const interval = setInterval(() => dispatch({ type: 'TICK_COUNTDOWN' }), 1000);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      dispatch({ type: 'START_PLAYING' });
    }, 3100);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [state.phase]);

  // Integer second display
  useEffect(() => {
    if (state.phase !== 'playing') return;
    const interval = setInterval(() => {
      timerSecondsRef.current = Math.max(0, timerSecondsRef.current - 1);
      setTimerSeconds(timerSecondsRef.current);
    }, 1000);
    return () => clearInterval(interval);
  }, [state.phase, state.currentIndex]);

  // Auto-advance after feedback
  useEffect(() => {
    if (state.phase !== 'feedback') return;
    const timeout = setTimeout(() => dispatch({ type: 'ADVANCE' }), 500);
    return () => clearTimeout(timeout);
  }, [state.phase, state.currentIndex, state.lives]);

  const onDigit = useCallback((digit: string) => dispatch({ type: 'DIGIT', digit }), []);
  const onBackspace = useCallback(() => dispatch({ type: 'BACKSPACE' }), []);
  const onSubmit = useCallback(() => {
    const elapsed = (config.timeLimitSeconds - timerSecondsRef.current) * 1000;
    dispatch({ type: 'SUBMIT', timeUsedMs: elapsed });
  }, [config.timeLimitSeconds]);
  const onRetry = useCallback(() => dispatch({ type: 'RETRY' }), []);
  const onStart = useCallback(() => dispatch({ type: 'START_COUNTDOWN' }), []);

  return {
    phase: state.phase,
    feedback: state.feedback,
    currentQuestion: state.questions[state.currentIndex] ?? null,
    currentInput: state.currentInput,
    lives: state.lives,
    score: state.score,
    questionNumber: state.currentIndex + 1,
    totalQuestions: config.questionsPerRound,
    timerProgress,
    timerSeconds,
    countdownSeconds: state.countdownSeconds,
    results: state.results,
    onDigit,
    onBackspace,
    onSubmit,
    onRetry,
    onStart,
  };
}
