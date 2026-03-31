export interface Animal {
  name: string;
  image: string;
  isCarnivore: boolean;
}

export interface Question {
  askedAnimal: string;
  shownAnimal: string;
  correctAnswer: boolean;
}

export type GamePhase = 'start' | 'playing' | 'feedback' | 'transitioning' | 'end';

export interface GameState {
  phase: GamePhase;
  currentQuestionIndex: number;
  questions: Question[];
  score: number;
  lastAnswerCorrect: boolean | null;
  showFood: boolean;
}
