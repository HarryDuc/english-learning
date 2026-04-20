'use client';

import { Medal, Users, CalendarDays, Award, Trophy } from 'lucide-react';

const bracket = [
  {
    round: 'Quarter Final',
    matches: ['Alex vs Mei', 'Diego vs Hana', 'Kim vs Sara', 'Liam vs Noor'],
  },
  { round: 'Semi Final', matches: ['W1 vs W2', 'W3 vs W4'] },
  { round: 'Grand Final', matches: ['Winner A vs Winner B'] },
];

export default function TournamentPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
          <Trophy className="w-4 h-4" />
          Weekly Tournament
        </p>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          64-player Championships
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Knockout brackets with coin rewards, badges, and livestream
          scoreboard.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-zinc-500">Bracket</p>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  64 • 32 • 16 • 8 • Final
                </h3>
              </div>
              <button className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-semibold">
                Join Next Week
              </button>
            </div>
            <div className="space-y-4">
              {bracket.map(stage => (
                <div
                  key={stage.round}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4"
                >
                  <p className="text-sm uppercase tracking-wide text-zinc-500 mb-2">
                    {stage.round}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {stage.matches.map(match => (
                      <div
                        key={match}
                        className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-3 py-2 flex items-center justify-between"
                      >
                        <span>{match}</span>
                        <span className="text-xs text-zinc-500">Pending</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-purple-500 to-blue-600 text-white p-6">
            <p className="text-sm uppercase tracking-wide text-purple-100">
              Final Prize
            </p>
            <p className="text-3xl font-bold">2,000 Coins + Elite Badge</p>
            <p className="text-sm text-purple-100 mt-2">
              Runners-up earn Power-ups, double XP cards, and exclusive avatars.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays className="w-4 h-4 text-blue-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Schedule
              </p>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Qualifiers start Friday 8PM, Finals on Sunday. Streams available
              via mobile & web.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-emerald-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Squad Boost
              </p>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Create 4-member squads, share hints, strategize for upcoming
              rounds.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Medal className="w-4 h-4 text-yellow-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Rewards
              </p>
            </div>
            <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-2">
              <li>• Champion badge + profile animation</li>
              <li>• 1,000–2,000 coins + XP boosters</li>
              <li>• Special tournament avatar frame</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
