import { FillBlankQuestion } from '../types/vocabulary-course.types';

type FillBlankTabProps = {
  question: FillBlankQuestion | undefined;
  answer: string;
  onAnswerChange: (value: string) => void;
};

export const FillBlankTab = ({
  question,
  answer,
  onAnswerChange,
}: FillBlankTabProps) => {
  if (!question) {
    return null;
  }

  return (
    <section className="grid gap-4 rounded-xl border border-zinc-200 bg-white p-4 md:grid-cols-5 dark:border-zinc-800 dark:bg-zinc-900">
      <article className="md:col-span-3 rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
        <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          Dịch từ này sang tiếng Anh
        </p>
        <h3 className="mt-8 text-4xl font-semibold text-zinc-900 dark:text-zinc-50">
          {question.prompt.replace('Dịch từ này sang tiếng Anh: ', '')}
        </h3>
        <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">{question.hint}</p>
      </article>

      <article className="md:col-span-2 space-y-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
        <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className="h-1.5 w-[5%] rounded-full bg-zinc-900 dark:bg-zinc-200" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
            Nhập đáp án
          </p>
          <input
            value={answer}
            onChange={event => onAnswerChange(event.target.value)}
            placeholder="Nhập từ tiếng Anh..."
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
