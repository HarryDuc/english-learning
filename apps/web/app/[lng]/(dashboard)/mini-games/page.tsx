'use client';

import { Puzzle, Zap, Volume2, Type, Joystick } from 'lucide-react';

const games = [
  {
    title: 'Speed Translation',
    description: 'Translate as many prompts as possible in 60 seconds.',
    reward: '+80 XP',
    icon: Zap,
  },
  {
    title: 'Listening Marathon',
    description: 'Fill missing words from fast-paced audio clips.',
    reward: '+90 XP',
    icon: Volume2,
  },
  {
    title: 'Word Shooter',
    description: 'Shoot synonyms/antonyms before the timer expires.',
    reward: '+70 XP',
    icon: Joystick,
  },
  {
    title: 'Puzzle Sentence Ordering',
    description: 'Drag blocks into grammatically correct order.',
    reward: '+60 XP',
    icon: Puzzle,
  },
  {
    title: 'Quick Grammar Fix',
    description: 'Spot errors in 15-second micro challenges.',
    reward: '+50 XP',
    icon: Type,
  },
];

export default function MiniGamesPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-pink-600">
          <Puzzle className="w-4 h-4" />
          Mini Games Arcade
        </p>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Quick Challenges & Power Plays
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Boost retention with fast-paced games. Stack XP boosters, unlock
          power-ups, and keep streaks alive in minutes.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {games.map(game => (
          <div
            key={game.title}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 hover:border-pink-500 transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                <game.icon className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">{game.reward}</p>
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {game.title}
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {game.description}
            </p>
            <button className="mt-4 w-full py-2 rounded-lg bg-pink-600 text-white text-sm font-semibold">
              Play Now
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
