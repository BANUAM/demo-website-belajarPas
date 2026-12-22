export type LearningStyleId = "visual" | "auditori" | "kinestetik";

export interface QuizOption {
  id: string;
  label: string;
  style: LearningStyleId;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: QuizOption[];
}

export interface LearningPersona {
  id: LearningStyleId;
  title: string;
  subtitle: string;
  badge: string;
  accentBg: string;
  description: string;
  tips: string[];
}

export interface StyleBreakdown {
  style: LearningStyleId;
  label: string;
  count: number;
  percentage: number;
}

export interface QuizResult {
  name: string;
  email: string;
  primaryPersona: LearningPersona;
  matchPercentage: number;
  breakdown: StyleBreakdown[];
}
