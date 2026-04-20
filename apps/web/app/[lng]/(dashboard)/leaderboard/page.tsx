'use client';

import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

export default function LeaderboardPage() {
  const rankings = [
    { rank: 1, name: 'Alex Chen', xp: 12500, streak: 45, badge: '🥇' },
    { rank: 2, name: 'Sarah Johnson', xp: 11800, streak: 42, badge: '🥈' },
    { rank: 3, name: 'Mike Wilson', xp: 11200, streak: 38, badge: '🥉' },
    { rank: 4, name: 'Emma Davis', xp: 9800, streak: 35, badge: '' },
    {
      rank: 5,
      name: 'You',
      xp: 8450,
      streak: 7,
      badge: '',
      isCurrentUser: true,
    },
    { rank: 6, name: 'John Smith', xp: 8200, streak: 28, badge: '' },
    { rank: 7, name: 'Lisa Brown', xp: 7800, streak: 25, badge: '' },
    { rank: 8, name: 'Tom Anderson', xp: 7500, streak: 22, badge: '' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Leaderboard
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Compete with other learners and climb the ranks
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 2nd Place */}
        <div className="order-2 md:order-1">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 text-center">
            <div className="text-4xl mb-2">🥈</div>
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-linear-to-r from-gray-400 to-gray-500 flex items-center justify-center text-white font-bold text-xl">
              {rankings[1].name.charAt(0)}
            </div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
              {rankings[1].name}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {rankings[1].xp.toLocaleString()} XP
            </p>
            <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                🔥 {rankings[1].streak} day streak
              </p>
            </div>
          </div>
        </div>

        {/* 1st Place */}
        <div className="order-1 md:order-2">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl p-6 border-2 border-yellow-300 text-center transform scale-105">
            <div className="text-5xl mb-2">👑</div>
            <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-white flex items-center justify-center text-yellow-600 font-bold text-2xl shadow-lg">
              {rankings[0].name.charAt(0)}
            </div>
            <h3 className="font-bold text-white mb-1 text-lg">
              {rankings[0].name}
            </h3>
            <p className="text-sm text-yellow-100 font-medium">
              {rankings[0].xp.toLocaleString()} XP
            </p>
            <div className="mt-3 pt-3 border-t border-yellow-300/50">
              <p className="text-xs text-yellow-100">
                🔥 {rankings[0].streak} day streak
              </p>
            </div>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="order-3">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 text-center">
            <div className="text-4xl mb-2">🥉</div>
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-linear-to-r from-orange-400 to-orange-500 flex items-center justify-center text-white font-bold text-xl">
              {rankings[2].name.charAt(0)}
            </div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
              {rankings[2].name}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {rankings[2].xp.toLocaleString()} XP
            </p>
            <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                🔥 {rankings[2].streak} day streak
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Rankings */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            All Rankings
          </h3>
        </div>
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {rankings.map(user => (
            <div
              key={user.rank}
              className={`p-4 flex items-center gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors ${
                user.isCurrentUser
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500'
                  : ''
              }`}
            >
              <div className="flex items-center justify-center w-12">
                {user.badge ? (
                  <span className="text-2xl">{user.badge}</span>
                ) : (
                  <span
                    className={`text-lg font-bold ${
                      user.isCurrentUser
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    #{user.rank}
                  </span>
                )}
              </div>
              <div className="w-12 h-12 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p
                    className={`font-medium ${
                      user.isCurrentUser
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-zinc-900 dark:text-zinc-50'
                    }`}
                  >
                    {user.name}
                  </p>
                  {user.isCurrentUser && (
                    <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                      You
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {user.xp.toLocaleString()} XP
                  </p>
                  <div className="flex items-center gap-1 text-sm text-orange-500">
                    <TrendingUp className="w-4 h-4" />
                    <span>{user.streak} days</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
          Your Badges
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'First Steps', icon: '🎯', earned: true },
            { name: 'Week Warrior', icon: '🔥', earned: true },
            { name: 'Vocabulary Master', icon: '📚', earned: true },
            { name: 'Grammar Guru', icon: '✨', earned: false },
          ].map((badge, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border-2 text-center ${
                badge.earned
                  ? 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800'
                  : 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 opacity-50'
              }`}
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                {badge.name}
              </p>
              {badge.earned && (
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Earned
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
