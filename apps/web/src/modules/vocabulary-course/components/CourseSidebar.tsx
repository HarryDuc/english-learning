import { CourseLesson, CourseOverview } from '../types/vocabulary-course.types';

type CourseSidebarProps = {
  overview: CourseOverview;
  lessons: CourseLesson[];
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
};

const getPercent = (value: number, total: number) => {
  if (total <= 0) {
    return 0;
  }

  return Math.round((value / total) * 100);
};

export const CourseSidebar = ({
  overview,
  lessons,
  activeLessonId,
  onSelectLesson,
}: CourseSidebarProps) => {
  const overallProgress = getPercent(overview.completedWords, overview.totalWords);

  return (
    <aside className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <header className="border-b border-zinc-100 pb-4 dark:border-zinc-800">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {overview.title}
          </h2>
          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            {overview.level}
          </span>
        </div>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{overview.subtitle}</p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {overview.completedWords}/{overview.totalWords} từ đã học
        </p>
        <div className="mt-3 h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className="h-2 rounded-full bg-zinc-900 dark:bg-zinc-200" style={{ width: `${overallProgress}%` }} />
        </div>
      </header>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
            Danh sách bài học
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{overview.totalLessons}</p>
        </div>
        <div className="max-h-[720px] space-y-2 overflow-y-auto pr-1">
          {lessons.map(lesson => {
            const lessonProgress = getPercent(lesson.learnedWords, lesson.totalWords);
            const isActive = lesson.id === activeLessonId;

            return (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={`w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                  isActive
                    ? 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40'
                    : 'border-zinc-200 bg-white hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {lesson.title}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {lessonProgress}%
                  </p>
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {lesson.learnedWords} từ • {lesson.totalWords} từ vựng
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div className="h-1.5 rounded-full bg-blue-600" style={{ width: `${lessonProgress}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
