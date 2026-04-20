'use client';

import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export default function DailyChallenge() {
  const { t } = useTranslation('dashboard');

  const challenges = [
    {
      id: 1,
      type: t('dailyChallenge.items.vocabulary.type'),
      unit: t('dailyChallenge.items.vocabulary.unit'),
      count: 20,
      icon: '📚',
    },
    {
      id: 2,
      type: t('dailyChallenge.items.translation.type'),
      unit: t('dailyChallenge.items.translation.unit'),
      count: 3,
      icon: '🌐',
    },
    {
      id: 3,
      type: t('dailyChallenge.items.pronunciation.type'),
      unit: t('dailyChallenge.items.pronunciation.unit'),
      count: 1,
      icon: '🎤',
    },
  ];

  return (
    <div className="bg-linear-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5" />
        <h3 className="text-lg font-semibold">{t('dailyChallenge.title')}</h3>
      </div>
      <p className="text-blue-100 mb-4">
        {t('dailyChallenge.description')}
      </p>
      <div className="space-y-2 mb-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{challenge.icon}</span>
              <div>
                <p className="font-medium">{challenge.type}</p>
                <p className="text-sm text-blue-100">
                  {challenge.count} {challenge.unit}
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-white"></div>
            </div>
          </div>
        ))}
      </div>
      <Link
        href="/vocabulary"
        className="flex items-center justify-center gap-2 w-full bg-white text-blue-600 font-medium py-2 rounded-lg hover:bg-blue-50 transition-colors"
      >
        {t('dailyChallenge.startButton')}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

