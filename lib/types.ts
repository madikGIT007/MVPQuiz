export type Subject = 'informatics' | 'physics';

export type Question = {
  id: string;
  subject: Subject;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string | null;
};

export type GameResultPayload = {
  userId: string;
  subject: Subject;
  score: number;
  correctCount: number;
  totalCount: number;
  durationSec: number;
};

export type LeaderboardEntry = {
  userId: string;
  fullName: string;
  className: string | null;
  totalScore: number;
};
