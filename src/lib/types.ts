export interface Category {
  id: number;
  name: string;
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export interface QuizResult {
  score: number;
  wrong: number;
  total: number;
  categoryName: string;
}

export interface QuizSessions {
  categoryId: number;
  questions: QuizQuestion[];
  index: number;
  score: number;
  wrong: number;
  timeLeft: number;
  startedAt: number;
}
