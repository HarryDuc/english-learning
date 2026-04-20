'use client';

import { Coins, ShoppingBag, Crown, Shield } from 'lucide-react';

const bundles = [
  { title: 'Starter Pack', coins: 500, price: '$4.99' },
  { title: 'Power Pack', coins: 1500, price: '$12.99' },
  { title: 'Pro Stack', coins: 3200, price: '$24.99' },
];

const tiers = [
  {
    name: 'Basic',
    price: 'Free',
    perks: ['Daily missions', 'Mini games', 'Limited AI coach'],
  },
  {
    name: 'Premium',
    price: '$9.99/mo',
    perks: ['Full AI coach', 'Battle mode', 'Offline cache', 'Video lessons'],
  },
  {
    name: 'Pro',
    price: '$19.99/mo',
    perks: ['Tutor feedback', 'Advanced analytics', 'Unlimited tournaments'],
  },
];

export default function ShopPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">
          <Coins className="w-4 h-4" />
          Store & Currency
        </p>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Coins, Boosters, and Subscriptions
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Earn coins via quests, battles, streaks—or grab bundles & unlock tiers
          for premium AI features.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-zinc-500">Coin Bundles</p>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  Instant currency for boosters
                </h3>
              </div>
              <button className="px-4 py-2 rounded-lg bg-yellow-500 text-white text-sm font-semibold">
                Add Payment
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {bundles.map(bundle => (
                <div
                  key={bundle.title}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 text-center flex flex-col gap-2"
                >
                  <p className="text-sm text-zinc-500">{bundle.title}</p>
                  <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                    {bundle.coins}
                  </p>
                  <p className="text-xs text-zinc-500">coins</p>
                  <button className="mt-2 w-full py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">
                    {bundle.price}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-700 text-white p-6">
            <ShoppingBag className="w-6 h-6 text-yellow-300 mb-3" />
            <p className="text-sm uppercase tracking-wide text-yellow-200">
              Marketplace
            </p>
            <p className="text-2xl font-semibold mt-1">
              Specialized packs & avatars
            </p>
            <ul className="mt-3 text-sm text-yellow-100 space-y-1">
              <li>• Business English vocabulary pack</li>
              <li>• IELTS grammar drills + templates</li>
              <li>• Themed avatars & UI skins</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          {tiers.map(tier => (
            <div
              key={tier.name}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6"
            >
              <div className="flex items-center gap-2 mb-2">
                {tier.name === 'Pro' ? (
                  <Shield className="w-4 h-4 text-blue-500" />
                ) : (
                  <Crown className="w-4 h-4 text-yellow-500" />
                )}
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {tier.name}
                </p>
              </div>
              <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                {tier.price}
              </p>
              <ul className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
                {tier.perks.map(perk => (
                  <li key={perk}>• {perk}</li>
                ))}
              </ul>
              <button className="mt-4 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-sm font-semibold">
                Upgrade
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
