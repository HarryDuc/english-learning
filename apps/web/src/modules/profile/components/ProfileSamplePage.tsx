'use client';

import {
  Award,
  Bell,
  BookOpenCheck,
  Clock3,
  Globe,
  Moon,
  Settings as SettingsIcon,
  ShieldCheck,
  Sun,
  Trophy,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { profileMockData } from '../data/mock-profile-data';
import { CourseProgress } from '../types/profile.types';

const getPercent = (value: number, total: number) => {
  if (total <= 0) {
    return 0;
  }

  return Math.min(100, Math.round((value / total) * 100));
};

const CourseProgressCard = ({ course }: { course: CourseProgress }) => {
  const { t } = useTranslation('profile');
  const progress = getPercent(course.completedLessons, course.totalLessons);

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {course.title}
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {course.description}
          </p>
        </div>
        <span className="rounded-full border border-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
          {course.level}
        </span>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t('courses.progressLabel', {
          completed: course.completedLessons,
          total: course.totalLessons,
        })}
      </p>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-right text-xs font-medium text-blue-600">
        {progress}%
      </p>
    </article>
  );
};

export const ProfileSamplePage = () => {
  const { t } = useTranslation('profile');
  const { theme, setTheme } = useTheme();
  const { user, learningSummary, courses, recentActivities, badges, securitySessions } =
    profileMockData;
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    streakReminder: true,
    achievement: true,
    weeklyReport: false,
  });
  const [interfaceLanguage, setInterfaceLanguage] = useState('en');
  const [learningLanguage, setLearningLanguage] = useState('en');
  const [dailyGoal, setDailyGoal] = useState(20);
  const [difficultyLevel, setDifficultyLevel] = useState('intermediate');
  const lessonProgress = getPercent(
    learningSummary.completedLessons,
    learningSummary.totalLessons,
  );
  const vocabularyProgress = getPercent(
    learningSummary.learnedVocabulary,
    learningSummary.totalVocabularyTarget,
  );
  const notificationKeys = [
    'dailyReminder',
    'streakReminder',
    'achievement',
    'weeklyReport',
  ] as const;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-lg font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">
                {user.avatarFallback}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  {user.fullName}
                </h1>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {user.email}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {user.role}
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                {user.status}
              </span>
              <span className="rounded-full bg-blue-100 px-2.5 py-1 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                {user.level}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{user.bio}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t('summary.displayName')}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {user.displayName}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t('summary.phone')}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {user.phone}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t('summary.joined')}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {user.joinedAt}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t('summary.lastLogin')}
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {user.lastLoginAt}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {t('learningOverview.lessonProgress.title')}
            </p>
            <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {lessonProgress}%
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {t('learningOverview.lessonProgress.subtitle', {
                completed: learningSummary.completedLessons,
                total: learningSummary.totalLessons,
              })}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {t('learningOverview.vocabularyAchieved.title')}
            </p>
            <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {learningSummary.learnedVocabulary}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {t('learningOverview.vocabularyAchieved.subtitle', {
                target: learningSummary.totalVocabularyTarget,
              })}
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-blue-600"
                style={{ width: `${vocabularyProgress}%` }}
              />
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <Clock3 className="h-4 w-4" />
              <p className="text-sm">{t('learningOverview.weeklyStudy.title')}</p>
            </div>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              {t('learningOverview.weeklyStudy.hours', {
                hours: learningSummary.weeklyStudyHours,
              })}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('learningOverview.weeklyStudy.streak', {
                days: learningSummary.streakDays,
              })}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <header className="flex items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-blue-600" />
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {t('courses.title')}
            </h2>
          </header>
          <div className="space-y-3">
            {courses.map(course => (
              <CourseProgressCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <header className="mb-3 flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {t('achievements.title')}
              </h2>
            </header>
            <div className="space-y-3">
              {badges.map(badge => (
                <article key={badge.id} className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {badge.name}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {badge.description}
                  </p>
                  <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                    {t('achievements.earnedAt', { date: badge.earnedAt })}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <header className="mb-3 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-blue-600" />
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {t('activities.title')}
              </h2>
            </header>
            <div className="space-y-3">
              {recentActivities.map(activity => (
                <article key={activity.id} className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {activity.occurredAt}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {t('activities.score')}: {activity.score ?? '-'} |{' '}
                    {t('activities.duration')}: {activity.duration ?? '-'}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <header className="mb-3 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {t('security.title')}
          </h2>
        </header>
        <div className="grid gap-3 md:grid-cols-2">
          {securitySessions.map(session => (
            <article key={session.id} className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {session.deviceName}
                </p>
                {session.isCurrent ? (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {t('security.current')}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {session.browser} - {session.location}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {t('security.lastActive', { date: session.lastActiveAt })}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex items-center gap-3">
              {theme === 'dark' ? (
                <Moon className="h-5 w-5 text-blue-600" />
              ) : (
                <Sun className="h-5 w-5 text-blue-600" />
              )}
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {t('appearance.title')}
              </h2>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {t('appearance.themeLabel')}
              </label>
              <select
                value={theme}
                onChange={event => setTheme(event.target.value)}
                className="w-full text-black rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white dark:border-zinc-700 dark:bg-zinc-800"
              >
                <option value="light">{t('appearance.themes.light')}</option>
                <option value="dark">{t('appearance.themes.dark')}</option>
                <option value="system">{t('appearance.themes.system')}</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex items-center gap-3">
              <Bell className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {t('notifications.title')}
              </h2>
            </div>
            <div className="space-y-4">
              {notificationKeys.map((key) => (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                      {t(`notifications.items.${key}.label`)}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t(`notifications.items.${key}.description`)}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setNotifications({
                        ...notifications,
                        [key]: !notifications[key],
                      })
                    }
                    className={`relative h-6 w-12 rounded-full transition-colors ${
                      notifications[key]
                        ? 'bg-blue-600'
                        : 'bg-zinc-300 dark:bg-zinc-700'
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications[key] ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex items-center gap-3">
              <Globe className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {t('languageRegion.title')}
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t('languageRegion.interfaceLanguage')}
                </label>
                <select
                  value={interfaceLanguage}
                  onChange={event => setInterfaceLanguage(event.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black dark:text-white dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <option value="en">{t('languageRegion.languages.en')}</option>
                  <option value="vi">{t('languageRegion.languages.vi')}</option>
                  <option value="zh">{t('languageRegion.languages.zh')}</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t('languageRegion.learningLanguage')}
                </label>
                <select
                  value={learningLanguage}
                  onChange={event => setLearningLanguage(event.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black dark:text-white dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <option value="en">{t('languageRegion.languages.en')}</option>
                  <option value="vi">{t('languageRegion.languages.vi')}</option>
                  <option value="zh">{t('languageRegion.languages.zh')}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex items-center gap-3">
              <SettingsIcon className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {t('learningPreferences.title')}
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t('learningPreferences.dailyGoal')}
                </label>
                <input
                  type="number"
                  value={dailyGoal}
                  onChange={event => setDailyGoal(Number(event.target.value))}
                  min={5}
                  max={100}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black dark:text-white dark:border-zinc-700 dark:bg-zinc-800"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t('learningPreferences.difficultyLevel')}
                </label>
                <select
                  value={difficultyLevel}
                  onChange={event => setDifficultyLevel(event.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black dark:text-white dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <option value="beginner">
                    {t('learningPreferences.levels.beginner')}
                  </option>
                  <option value="intermediate">
                    {t('learningPreferences.levels.intermediate')}
                  </option>
                  <option value="advanced">
                    {t('learningPreferences.levels.advanced')}
                  </option>
                </select>
              </div>
              <button className="rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700">
                {t('learningPreferences.save')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
