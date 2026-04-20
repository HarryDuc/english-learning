import { Volume2 } from 'lucide-react';

import { VocabularyItem } from '../types/vocabulary-course.types';

type LearnWordsTabProps = {
  words: VocabularyItem[];
};

const partOfSpeechLabel = {
  v: 'v',
  n: 'n',
  adj: 'adj',
  adv: 'adv',
} as const;

export const LearnWordsTab = ({ words }: LearnWordsTabProps) => {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="grid grid-cols-[1.8fr_1fr_1.5fr_2.2fr_0.8fr] border-b border-zinc-200 px-4 py-3 text-xs font-semibold text-zinc-500 uppercase dark:border-zinc-800 dark:text-zinc-400">
        <p>Từ vựng</p>
        <p>Loại từ</p>
        <p>Nghĩa</p>
        <p>Ví dụ</p>
        <p className="text-right">Trạng thái</p>
      </div>
      <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {words.map(word => (
          <div
            key={word.id}
            className="grid grid-cols-[1.8fr_1fr_1.5fr_2.2fr_0.8fr] items-start gap-3 px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {word.word}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {word.pronunciation}
              </p>
            </div>
            <div className="pt-1">
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                {partOfSpeechLabel[word.partOfSpeech]}
              </span>
            </div>
            <p className="pt-1 text-sm text-zinc-700 dark:text-zinc-300">
              {word.meaning}
            </p>
            <div className="flex gap-2 pt-1">
              <Volume2 className="mt-0.5 h-4 w-4 text-zinc-400" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{word.example}</p>
            </div>
            <div className="flex justify-end pt-1">
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                {word.isLearned ? 'Đã thuộc' : 'Chưa thuộc'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
