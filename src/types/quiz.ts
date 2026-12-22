export type LearningStyleId = "visual" | "auditori" | "kinestetik" | "analitis";

export type EducationLevel = "SMA" | "Mahasiswa";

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
  color: string;
  accentBg: string;
  description: string;
  strengths: string[];
  tips: string[];
  recommendedTools: string[];
}

export interface StyleBreakdown {
  style: LearningStyleId;
  label: string;
  count: number;
  percentage: number;
}

export interface QuizResult {
  submissionId: string;
  name: string;
  email: string;
  educationLevel: EducationLevel;
  primaryPersona: LearningPersona;
  secondaryPersona: LearningPersona;
  matchPercentage: number;
  breakdown: StyleBreakdown[];
  createdAt: string;
}

export interface QuizSubmissionRecord {
  id: string;
  name: string;
  email: string;
  educationLevel: EducationLevel;
  answers: Record<number, string>;
  primaryStyle: LearningStyleId;
  createdAt: string;
}
