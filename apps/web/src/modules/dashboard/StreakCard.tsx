'use client';

import { Flame } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function StreakCard() {
  const { t } = useTranslation('dashboard');
  const streak = 7; // Example data

  return (
    <div className="bg-linear-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-orange-100 mb-1">{t('streakCard.title')}</p>
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6" />
            <span className="text-4xl font-bold">{streak}</span>
            <span className="text-lg text-orange-100">{t('streakCard.days')}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-orange-100">
        <span>🔥 {t('streakCard.encouragement')}</span>
      </div>
      <div className="mt-4 pt-4 border-t border-orange-400/30">
        <p className="text-xs text-orange-100">
          {t('streakCard.hint')}
        </p>
      </div>
    </div>
  );
}

