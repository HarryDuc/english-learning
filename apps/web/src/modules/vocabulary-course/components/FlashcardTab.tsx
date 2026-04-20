import { FlashcardPair } from '../types/vocabulary-course.types';

type FlashcardTabProps = {
  pairs: FlashcardPair[];
};

export const FlashcardTab = ({ pairs }: FlashcardTabProps) => {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <header className="mb-4">
        <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Ghép thẻ từ vựng
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Nối từ tiếng Anh với nghĩa tương ứng để ghi nhớ nhanh hơn.
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        {pairs.map(pair => (
          <div
            key={pair.id}
            className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
              Thẻ từ
            </p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {pair.front}
            </p>
            <p className="mt-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
              Đáp án
            </p>
            <p className="mt-1 text-base text-zinc-700 dark:text-zinc-300">{pair.back}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
