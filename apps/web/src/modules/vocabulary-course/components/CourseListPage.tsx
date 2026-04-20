import Link from 'next/link';

import { vocabularyCourseCatalogMockData } from '../data/mock-vocabulary-course-data';

const getPercent = (value: number, total: number) => {
  if (total <= 0) {
    return 0;
  }

  return Math.round((value / total) * 100);
};

export const CourseListPage = () => {
  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Danh sách khóa học
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Chọn khóa học để bắt đầu học theo từng module chi tiết.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {vocabularyCourseCatalogMockData.map(course => {
          const wordProgress = getPercent(course.completedWords, course.totalWords);
          const lessonProgress = getPercent(
            course.completedLessons,
            course.totalLessons,
          );

          return (
            <article
              key={course.courseId}
              className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div
                className={`rounded-lg bg-linear-to-r p-4 text-white ${course.thumbnailColor}`}
              >
                <p className="text-xs font-medium uppercase">{course.level}</p>
                <h2 className="mt-2 text-lg font-semibold">{course.title}</h2>
                <p className="mt-1 text-sm text-white/90">{course.subtitle}</p>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Từ đã học</span>
                    <span>
                      {course.completedWords}/{course.totalWords}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className="h-1.5 rounded-full bg-blue-600"
                      style={{ width: `${wordProgress}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Bài học</span>
                    <span>
                      {course.completedLessons}/{course.totalLessons}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className="h-1.5 rounded-full bg-emerald-600"
                      style={{ width: `${lessonProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              <Link
                href={`/courses/${course.courseId}`}
                className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
              >
                Vào học chi tiết
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
};
