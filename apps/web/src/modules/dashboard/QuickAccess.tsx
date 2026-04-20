'use client';

import Link from 'next/link';
import {
  BookOpen,
  Languages,
  Volume2,
  FileText,
  RotateCcw,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function QuickAccess() {
  const { t } = useTranslation('dashboard');

  const quickActions = [
    {
      name: t('quickAccess.items.vocabulary'),
      href: '/vocabulary',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: t('quickAccess.items.translation'),
      href: '/translation',
      icon: Languages,
      color: 'from-green-500 to-green-600',
    },
    {
      name: t('quickAccess.items.pronunciation'),
      href: '/pronunciation',
      icon: Volume2,
      color: 'from-purple-500 to-purple-600',
    },
    {
      name: t('quickAccess.items.grammar'),
      href: '/grammar',
      icon: FileText,
      color: 'from-orange-500 to-orange-600',
    },
    {
      name: t('quickAccess.items.review'),
      href: '/review',
      icon: RotateCcw,
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
        {t('quickAccess.title')}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {quickActions.map((action) => (
          <Link
            key={action.name}
            href={action.href}
            className="flex flex-col items-center gap-3 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors group"
          >
            <div className={`p-3 rounded-lg bg-linear-to-br ${action.color} group-hover:scale-110 transition-transform`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">
              {action.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

