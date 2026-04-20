import { QuizQuestion } from '../types/vocabulary-course.types';

type QuizTabProps = {
  question: QuizQuestion | undefined;
  selectedOption: string;
  onSelectOption: (option: string) => void;
};

export const QuizTab = ({
  question,
  selectedOption,
  onSelectOption,
}: QuizTabProps) => {
  if (!question) {
    return null;
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">Câu hỏi 1 / 20</p>
      <h3 className="mt-2 text-center text-5xl font-semibold text-zinc-900 dark:text-zinc-50">
        {question.prompt}
      </h3>
      <p className="mt-3 text-center text-sm text-zinc-600 dark:text-zinc-400">
        Chọn nghĩa tiếng Việt phù hợp nhất với từ tiếng Anh đang hiển thị.
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === option;
          const optionLabel = String.fromCharCode(65 + index);

          return (
            <button
              key={option}
              onClick={() => onSelectOption(option)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-4 text-left transition-colors ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 dark:border-blue-600 dark:bg-blue-950/40'
                  : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800'
              }`}
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {optionLabel}
              </span>
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                {option}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
