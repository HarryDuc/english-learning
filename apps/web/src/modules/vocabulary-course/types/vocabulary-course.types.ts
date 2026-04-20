export type LearningTabType =
  | 'learn'
  | 'quiz'
  | 'flashcard'
  | 'fill-blank'
  | 'listening';

export type CourseLesson = {
  id: string;
  title: string;
  learnedWords: number;
  totalWords: number;
};

export type VocabularyItem = {
  id: string;
  word: string;
  pronunciation: string;
  partOfSpeech: 'v' | 'n' | 'adj' | 'adv';
  meaning: string;
  example: string;
  isLearned: boolean;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
};

export type FlashcardPair = {
  id: string;
  front: string;
  back: string;
};

export type FillBlankQuestion = {
  id: string;
  prompt: string;
  expectedAnswer: string;
  hint: string;
};

export type ListeningQuestion = {
  id: string;
  audioLabel: string;
  instruction: string;
  expectedAnswer: string;
};

export type CourseOverview = {
  courseId: string;
  title: string;
  subtitle: string;
  level: string;
  thumbnailColor: string;
  totalWords: number;
  completedWords: number;
  totalLessons: number;
  completedLessons: number;
};

export type VocabularyCourseMockData = {
  overview: CourseOverview;
  lessons: CourseLesson[];
  wordsByLesson: Record<string, VocabularyItem[]>;
  quizByLesson: Record<string, QuizQuestion[]>;
  flashcardsByLesson: Record<string, FlashcardPair[]>;
  fillBlankByLesson: Record<string, FillBlankQuestion[]>;
  listeningByLesson: Record<string, ListeningQuestion[]>;
};

export type CourseCatalogItem = {
  courseId: string;
  title: string;
  subtitle: string;
  level: string;
  totalWords: number;
  completedWords: number;
  totalLessons: number;
  completedLessons: number;
  thumbnailColor: string;
};
