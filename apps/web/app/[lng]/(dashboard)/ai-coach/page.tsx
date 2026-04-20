'use client';

import { useMemo } from 'react';
import {
  Bot,
  MessageSquare,
  Mic,
  PhoneCall,
  Send,
  Sparkles,
  Star,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Message {
  id: number;
  role: 'user' | 'coach';
  content: string;
  score?: {
    fluency: number;
    grammar: number;
    vocabulary: number;
  };
}

type SeedMessage = Omit<Message, 'id'>;

export default function AICoachPage() {
  const { t } = useTranslation('ai-coach');

  const topics = t('topics.items', { returnObjects: true }) as string[];
  const stylePresets = t('sidePanel.stylePresets.items', {
    returnObjects: true,
  }) as string[];
  const seedMessages = t('chat.seedMessages', {
    returnObjects: true,
  }) as SeedMessage[];

  const messages = useMemo(
    () =>
      seedMessages.map((message, index) => ({
        id: index + 1,
        ...message,
      })),
    [seedMessages],
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          {t('header.title')}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          {t('header.subtitle')}
        </p>
      </header>

      <section className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-zinc-500">{t('topics.helper')}</p>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              {t('topics.title')}
            </h2>
          </div>
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium">
            {t('topics.startVoiceCall')}
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {topics.map((topic) => (
            <button
              key={topic}
              className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-blue-500 hover:text-blue-600"
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {t('chat.coachName')}
                </p>
                <p className="text-xs text-green-500">{t('chat.status')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <Mic className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <PhoneCall className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[480px]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  {message.score && (
                    <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-white/20 rounded p-2 text-center">
                        {t('chat.score.fluency')}
                        <span className="block text-lg font-semibold">
                          {message.score.fluency}%
                        </span>
                      </div>
                      <div className="bg-white/20 rounded p-2 text-center">
                        {t('chat.score.grammar')}
                        <span className="block text-lg font-semibold">
                          {message.score.grammar}%
                        </span>
                      </div>
                      <div className="bg-white/20 rounded p-2 text-center">
                        {t('chat.score.vocabulary')}
                        <span className="block text-lg font-semibold">
                          {message.score.vocabulary}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-200 dark:border-zinc-800 p-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={t('chat.inputPlaceholder')}
                className="flex-1 px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-transparent focus:border-blue-500"
              />
              <button className="p-3 rounded-xl bg-blue-600 text-white">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                {t('sidePanel.instantFeedback.title')}
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {(t('sidePanel.instantFeedback.items', {
                returnObjects: true,
              }) as string[]).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                {t('sidePanel.sessionProgress.title')}
              </h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>{t('sidePanel.sessionProgress.fluency')}</span>
                <span className="font-semibold text-green-500">+5%</span>
              </div>
              <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full">
                <div
                  className="h-2 bg-blue-500 rounded-full"
                  style={{ width: '72%' }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span>{t('sidePanel.sessionProgress.grammar')}</span>
                <span className="font-semibold text-yellow-500">+2%</span>
              </div>
              <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full">
                <div
                  className="h-2 bg-yellow-500 rounded-full"
                  style={{ width: '64%' }}
                />
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-yellow-500" />
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                {t('sidePanel.stylePresets.title')}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {stylePresets.map((style) => (
                <span
                  key={style}
                  className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-medium"
                >
                  {style}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
