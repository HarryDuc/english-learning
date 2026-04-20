'use client';

import ProgressCard from '../../../../src/modules/dashboard/ProgressCard';
import DailyChallenge from '../../../../src/modules/dashboard/DailyChallenge';
import QuickAccess from '../../../../src/modules/dashboard/QuickAccess';
import StreakCard from '../../../../src/modules/dashboard/StreakCard';
import { BookOpen, Target, Award, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Dashboard() {
  const { t } = useTranslation('dashboard');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          {t('header.title')}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          {t('header.subtitle')}
        </p>
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ProgressCard
          title={t('progress.wordsLearned.title')}
          value="1,234"
          subtitle={t('progress.wordsLearned.subtitle')}
          icon={BookOpen}
          trend={12}
          color="text-blue-500"
        />
        <ProgressCard
          title={t('progress.masteryRate.title')}
          value="68%"
          subtitle={t('progress.masteryRate.subtitle')}
          icon={Target}
          trend={5}
          color="text-green-500"
        />
        <ProgressCard
          title={t('progress.xpPoints.title')}
          value="8,450"
          subtitle={t('progress.xpPoints.subtitle')}
          icon={Award}
          trend={8}
          color="text-purple-500"
        />
        <ProgressCard
          title={t('progress.accuracy.title')}
          value="87%"
          subtitle={t('progress.accuracy.subtitle')}
          icon={TrendingUp}
          trend={3}
          color="text-orange-500"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <DailyChallenge />
          <QuickAccess />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <StreakCard />

          {/* Leaderboard Preview */}
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              {t('leaderboard.title')}
            </h3>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map(rank => (
                <div
                  key={rank}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {rank}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                      {t('leaderboard.userLabel', { rank })}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-500">
                      {t('leaderboard.userXp', { xp: 10000 - rank * 500 })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Charts Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
          {t('charts.title')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chart placeholder */}
          <div className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
            <p className="text-zinc-500 dark:text-zinc-400">
              {t('charts.vocabularyPlaceholder')}
            </p>
          </div>
          <div className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
            <p className="text-zinc-500 dark:text-zinc-400">
              {t('charts.accuracyPlaceholder')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
