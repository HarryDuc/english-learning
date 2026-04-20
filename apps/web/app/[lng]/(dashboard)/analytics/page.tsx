'use client';

import { TrendingUp, TrendingDown, Target, Clock } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Analytics & Insights
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Track your learning progress and identify areas for improvement
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Time Spent
            </p>
            <Clock className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            24.5h
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
            This month
          </p>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Words Learned
            </p>
            <Target className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            1,234
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
            +156 this week
          </p>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Accuracy</p>
            <TrendingUp className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            87%
          </p>
          <p className="text-xs text-green-500 mt-1">+3% vs last week</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Weak Areas
            </p>
            <TrendingDown className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            3
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
            Grammar, Pronunciation
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vocabulary Progress */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Vocabulary Progress
          </h3>
          <div className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
            <p className="text-zinc-500 dark:text-zinc-400">
              Chart: Words learned over time
            </p>
          </div>
        </div>

        {/* Accuracy Trend */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Accuracy Trend
          </h3>
          <div className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
            <p className="text-zinc-500 dark:text-zinc-400">
              Chart: Accuracy over time
            </p>
          </div>
        </div>
      </div>

      {/* Weak Points */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
          Weak Points Analysis
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Past Tense
              </span>
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                65% accuracy
              </span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full"
                style={{ width: '65%' }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Pronunciation - 'th' sound
              </span>
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                58% accuracy
              </span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-2">
              <div
                className="bg-red-500 h-2 rounded-full"
                style={{ width: '58%' }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Conditional Sentences
              </span>
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                72% accuracy
              </span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-2">
              <div
                className="bg-yellow-500 h-2 rounded-full"
                style={{ width: '72%' }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Report */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Learning Report
          </h3>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            Export PDF
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
              Sessions This Week
            </p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              12
            </p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
              Average Session
            </p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              25 min
            </p>
          </div>
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
              Best Day
            </p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              Monday
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
