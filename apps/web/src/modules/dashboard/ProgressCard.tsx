'use client';

import { TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ProgressCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: number;
  color: string;
}

export default function ProgressCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color,
}: ProgressCardProps) {
  const { t } = useTranslation('dashboard');

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-zinc-500 dark:text-zinc-500">
              {subtitle}
            </p>
          )}
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-500 font-medium">
                +{trend}%
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-500">
                {t('progressCard.trendLabel')}
              </span>
            </div>
          )}
        </div>
        <div
          className={`p-3 rounded-lg ${color} bg-opacity-10 dark:bg-opacity-20`}
        >
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </div>
  );
}

