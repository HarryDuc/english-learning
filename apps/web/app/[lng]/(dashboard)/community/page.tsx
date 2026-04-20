'use client';

import {
  Users,
  UserPlus,
  MessageSquare,
  Swords,
  Calendar,
  Crown,
} from 'lucide-react';

const friends = [
  { name: 'Linh', progress: '+120 XP', status: 'Online' },
  { name: 'Carlos', progress: '+80 XP', status: 'Studying' },
  { name: 'Mei', progress: '+60 XP', status: 'Offline' },
];

const groups = [
  {
    name: 'IELTS Sprint',
    members: '12/20',
    activity: 'Mini tournament on Fri',
  },
  {
    name: 'Daily Standup Crew',
    members: '8/12',
    activity: 'Challenge: Grammar blitz',
  },
];

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
          <Users className="w-4 h-4" />
          Social & Study Groups
        </p>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Community Hub
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Add friends, launch 1v1 challenges, host study groups, and run Q&A
          threads.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-zinc-500">Friends & Challenges</p>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  Top study buddies
                </h3>
              </div>
              <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold">
                <UserPlus className="w-4 h-4 mr-2 inline" />
                Add friend
              </button>
            </div>
            <div className="space-y-3">
              {friends.map(friend => (
                <div
                  key={friend.name}
                  className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 p-4"
                >
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {friend.name}
                    </p>
                    <p className="text-sm text-zinc-500">{friend.progress}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500">
                      {friend.status}
                    </span>
                    <button className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs">
                      Challenge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-purple-500" />
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Community Q&A
              </h3>
            </div>
            <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800">
                <p className="font-medium text-zinc-900 dark:text-zinc-50">
                  “Difference between ‘would rather’ vs ‘prefer’?”
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  12 answers • 5 upvotes
                </p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800">
                <p className="font-medium text-zinc-900 dark:text-zinc-50">
                  “Help with IELTS speaking part 3 transitions?”
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  8 answers • 3 upvotes
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Swords className="w-4 h-4 text-rose-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Friend Challenges
              </p>
            </div>
            <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-2">
              <li>• Vocabulary duel (20 cards)</li>
              <li>• Translation sprint (3 prompts)</li>
              <li>• Listening relay (shared clips)</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                Study Groups
              </p>
            </div>
            <div className="space-y-3 text-sm">
              {groups.map(group => (
                <div
                  key={group.name}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3"
                >
                  <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {group.name}
                  </p>
                  <p className="text-xs text-zinc-500">{group.members}</p>
                  <p className="text-xs text-zinc-500 mt-1">{group.activity}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-4 h-4" />
              <p className="text-sm uppercase tracking-wide">Elite Club</p>
            </div>
            <p className="text-sm text-blue-100">
              Unlock closed study circles, mentorship sessions, and private
              tournaments.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
