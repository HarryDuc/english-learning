import { Volume2 } from 'lucide-react';

import { ListeningQuestion } from '../types/vocabulary-course.types';

type ListeningTabProps = {
  question: ListeningQuestion | undefined;
  answer: string;
  onAnswerChange: (value: string) => void;
};

export const ListeningTab = ({
  question,
  answer,
  onAnswerChange,
}: ListeningTabProps) => {
  if (!question) {
    return null;
  }

  return (
    <section className="grid gap-4 rounded-xl border border-zinc-200 bg-white p-4 md:grid-cols-5 dark:border-zinc-800 dark:bg-zinc-900">
      <article className="md:col-span-3 rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
        <p className="text-center text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          Câu hỏi 1 / 20
        </p>
        <div className="mt-6 flex justify-center">
          <button className="flex h-24 w-24 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
            <Volume2 className="h-7 w-7" />
          </button>
        </div>
        <p className="mt-5 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Nhấn biểu tượng loa để nghe lại phát âm từ bất cứ lúc nào.
        </p>
        <p className="mt-2 text-center text-sm text-zinc-600 dark:text-zinc-300">
          Mẫu âm thanh: <span className="font-semibold">{question.audioLabel}</span>
        </p>
      </article>

      <article className="md:col-span-2 space-y-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
        <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className="h-1.5 w-[5%] rounded-full bg-zinc-900 dark:bg-zinc-200" />
        </div>
        <div>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">{question.instruction}</p>
          <input
            value={answer}
            onChange={event => onAnswerChange(event.target.value)}
            placeholder="Nhập từ bạn vừa nghe..."
            className="mt-2 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
          />
        </div>
        <button className="w-full rounded-lg bg-zinc-900 px-3 py-2.5 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          Kiểm tra
        </button>
      </article>
    </section>
  );
};
