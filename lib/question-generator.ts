import { LevelConfig, MathOperator, Question } from '@/types/game';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion(config: LevelConfig, index: number): Question {
  const op = config.operators[Math.floor(Math.random() * config.operators.length)] as MathOperator;
  const max = config.maxOperand;
  const min = config.minOperand ?? 1;
  const maxB = config.maxOperandB ?? max;

  let a: number, b: number, answer: number;

  switch (op) {
    case '+': {
      a = randInt(min, max);
      b = randInt(min, max);
      answer = a + b;
      break;
    }
    case '-': {
      // Both operands at least `min`; ensure a >= b so result is non-negative
      a = randInt(min, max);
      b = randInt(min, a);
      answer = a - b;
      break;
    }
    case '*': {
      // a is the larger number, b is the multiplier (capped by maxOperandB)
      a = randInt(Math.max(min, 2), max);
      b = randInt(2, Math.max(maxB, 2));
      answer = a * b;
      break;
    }
    case '/': {
      // Integer division: pick divisor and quotient so a = divisor × quotient
      const divisorMax = Math.max(maxB, 2);
      const quotientMax = Math.min(max, 20);
      const divisor = randInt(2, divisorMax);
      const quotient = randInt(1, quotientMax);
      a = divisor * quotient;
      b = divisor;
      answer = quotient;
      break;
    }
  }

  return {
    id: `${config.level}-${index}-${Date.now()}`,
    operandA: a!,
    operator: op,
    operandB: b!,
    answer: answer!,
  };
}

export function generateQuestions(config: LevelConfig): Question[] {
  return Array.from({ length: config.questionsPerRound }, (_, i) =>
    generateQuestion(config, i),
  );
}

export function formatOperator(op: MathOperator): string {
  switch (op) {
    case '+': return '+';
    case '-': return '−';
    case '*': return '×';
    case '/': return '÷';
  }
}
