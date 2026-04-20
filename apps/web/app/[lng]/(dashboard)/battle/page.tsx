'use client';

import { Swords, Flame, Clock, Trophy } from 'lucide-react';

const challenges = [
  { type: 'Speed Translation', status: 'Ready', reward: '+120 XP' },
  { type: 'Listening Fill', status: 'Matching...', reward: '+90 XP' },
  { type: 'Synonym Duel', status: 'Cooldown 3m', reward: '+70 XP' },
];

export default function BattlePage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-rose-600">
          <Swords className="w-4 h-4" />
          1v1 Battle Arena
        </p>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Battle Mode
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Real-time duels across translation, listening, and vocabulary. Ranked
          matchmaking with live scoreboard.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-zinc-500">Matchmaking</p>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  Ready to battle?
                </h3>
              </div>
              <button className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-semibold">
                Queue for Ranked
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {challenges.map(item => (
                <div
                  key={item.type}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4"
                >
                  <p className="text-sm text-zinc-500 mb-1">{item.status}</p>
                  <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.type}
                  </p>
                  <p className="text-xs text-green-500 mt-2">{item.reward}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-white p-6">
            <p className="text-sm uppercase tracking-wide text-zinc-300">
              Live Scoreboard
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-zinc-300 text-sm">You</p>
                <p className="text-3xl font-bold">620 pts</p>
                <p className="text-green-400 text-xs">Multikill x2</p>
              </div>
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-zinc-300 text-sm">Opponent</p>
                <p className="text-3xl font-bold">580 pts</p>
                <p className="text-red-400 text-xs">On streak 3</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-4 h-4 text-orange-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Power-ups
              </p>
            </div>
            <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-2">
              <li>• Double XP (30 min)</li>
              <li>• Skip Cooldown</li>
              <li>• Auto Hint reveal</li>
            </ul>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-blue-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Match History
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Speed Translation</span>
                <span className="text-green-500">Win +90 XP</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Synonym Duel</span>
                <span className="text-red-500">Loss -8 LP</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-4 h-4 text-yellow-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Rank & Coins
              </p>
            </div>
            <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Diamond IV
            </p>
            <p className="text-sm text-zinc-500">1,240 coins available</p>
          </div>
        </div>
      </section>
    </div>
  );
}
