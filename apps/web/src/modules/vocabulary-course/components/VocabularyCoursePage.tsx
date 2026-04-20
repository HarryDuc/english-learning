'use client';

import { BookOpenText, Ear, FileText, Layers, SquarePen } from 'lucide-react';
import { useMemo, useState } from 'react';

import { LearningTabType, VocabularyCourseMockData } from '../types/vocabulary-course.types';
import { CourseSidebar } from './CourseSidebar';
import { FillBlankTab } from './FillBlankTab';
import { FlashcardTab } from './FlashcardTab';
import { LearnWordsTab } from './LearnWordsTab';
import { ListeningTab } from './ListeningTab';
import { QuizTab } from './QuizTab';

const tabs = [
  { id: 'learn', label: 'Học từ mới', icon: BookOpenText },
  { id: 'quiz', label: 'Trắc nghiệm', icon: FileText },
  { id: 'flashcard', label: 'Ghép thẻ', icon: Layers },
  { id: 'fill-blank', label: 'Điền từ', icon: SquarePen },
  { id: 'listening', label: 'Luyện nghe', icon: Ear },
] as const satisfies {
  id: LearningTabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[];

type VocabularyCoursePageProps = {
  course: VocabularyCourseMockData;
};

export const VocabularyCoursePage = ({ course }: VocabularyCoursePageProps) => {
  const [activeLessonId, setActiveLessonId] = useState(course.lessons[0]?.id ?? '');
  const [activeTab, setActiveTab] = useState<LearningTabType>('learn');
  const [quizAnswer, setQuizAnswer] = useState('');
  const [fillBlankAnswer, setFillBlankAnswer] = useState('');
  const [listeningAnswer, setListeningAnswer] = useState('');

  const words = useMemo(
    () => course.wordsByLesson[activeLessonId] ?? [],
    [activeLessonId, course],
  );
  const quizQuestion = useMemo(
    () => course.quizByLesson[activeLessonId]?.[0],
    [activeLessonId, course],
  );
  const flashcards = useMemo(
    () => course.flashcardsByLesson[activeLessonId] ?? [],
    [activeLessonId, course],
  );
  const fillBlankQuestion = useMemo(
    () => course.fillBlankByLesson[activeLessonId]?.[0],
    [activeLessonId, course],
  );
  const listeningQuestion = useMemo(
    () => course.listeningByLesson[activeLessonId]?.[0],
    [activeLessonId, course],
  );

  const renderTabContent = () => {
    if (activeTab === 'learn') {
      return <LearnWordsTab words={words} />;
    }

    if (activeTab === 'quiz') {
      return (
        <QuizTab
          question={quizQuestion}
          selectedOption={quizAnswer}
          onSelectOption={setQuizAnswer}
        />
      );
    }

    if (activeTab === 'flashcard') {
      return <FlashcardTab pairs={flashcards} />;
    }

    if (activeTab === 'fill-blank') {
      return (
        <FillBlankTab
          question={fillBlankQuestion}
          answer={fillBlankAnswer}
          onAnswerChange={setFillBlankAnswer}
        />
      );
    }

    return (
      <ListeningTab
        question={listeningQuestion}
        answer={listeningAnswer}
        onAnswerChange={setListeningAnswer}
      />
    );
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <CourseSidebar
        overview={course.overview}
        lessons={course.lessons}
        activeLessonId={activeLessonId}
        onSelectLesson={setActiveLessonId}
      />

      <section className="space-y-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-900">
          <nav className="grid grid-cols-2 gap-2 md:grid-cols-5">
            {tabs.map(tab => {
              const isActive = tab.id === activeTab;
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {renderTabContent()}
      </section>
    </div>
  );
};
