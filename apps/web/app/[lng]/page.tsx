import {
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Headphones,
  MessageCircle,
  Mic,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { getT } from 'next-i18next/server';

type StatItem = {
  value: string;
  label: string;
};

type FeatureItem = {
  title: string;
  description: string;
};

type StepItem = {
  step: string;
  title: string;
  description: string;
};

type TestimonialItem = {
  name: string;
  role: string;
  content: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type OutcomeItem = {
  week: string;
  result: string;
};

const featureIcons = [Mic, Target, BookOpen, Brain, Users, Headphones] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const { t } = await getT('home', { lng });

  const heroStats = t('hero.stats', { returnObjects: true }) as StatItem[];
  const socialProofItems = t('socialProof.items', {
    returnObjects: true,
  }) as StatItem[];
  const features = t('features.items', {
    returnObjects: true,
  }) as FeatureItem[];
  const steps = t('howItWorks.steps', {
    returnObjects: true,
  }) as StepItem[];
  const learningPaths = t('learningPaths.items', {
    returnObjects: true,
  }) as string[];
  const outcomes = t('outcomes.items', {
    returnObjects: true,
  }) as OutcomeItem[];
  const testimonials = t('testimonials.items', {
    returnObjects: true,
  }) as TestimonialItem[];
  const faqs = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <div className="min-h-screen bg-white text-black">
      <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-tight">
            {t('nav.brand')}
          </div>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#features" className="underline-offset-4 hover:underline">
              {t('nav.features')}
            </a>
            <a
              href="#how-it-works"
              className="underline-offset-4 hover:underline"
            >
              {t('nav.howItWorks')}
            </a>
            <a href="#reviews" className="underline-offset-4 hover:underline">
              {t('nav.reviews')}
            </a>
            <a href="#faq" className="underline-offset-4 hover:underline">
              {t('nav.faq')}
            </a>
          </nav>
          <Link
            href={`/${lng}/dashboard`}
            className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            {t('nav.cta')}
          </Link>
        </div>
      </header>

      <main>
        <section className="bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-20 md:grid-cols-2 md:py-24">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-300/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-indigo-100">
                <Sparkles className="h-3.5 w-3.5" />
                {t('hero.badge')}
              </p>
              <h1 className="text-3xl leading-tight font-semibold tracking-tight md:text-6xl">
                {t('hero.title.line1')}
                <br />
                <span className="text-indigo-300">
                  {t('hero.title.highlight')}
                </span>
                <br />
                {t('hero.title.line3')}
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-slate-300 md:text-xl">
                {t('hero.description')}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90">
                  {t('hero.primaryCta')}
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-indigo-200/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  {t('hero.secondaryCta')}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                {heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-indigo-200/10 bg-white/5 p-4"
                  >
                    <p className="text-4xl font-semibold">{item.value}</p>
                    <p className="text-sm text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-full rounded-3xl border border-indigo-200/15 bg-white/8 p-6 shadow-2xl backdrop-blur md:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-2xl font-semibold">
                    {t('dashboardCard.title')}
                  </p>
                  <span className="rounded-full border border-indigo-200/20 bg-indigo-100/10 px-3 py-1 text-xs font-medium">
                    {t('dashboardCard.live')}
                  </span>
                </div>
                <p className="mb-6 max-w-md text-sm text-slate-300">
                  {t('dashboardCard.description')}
                </p>
                <div className="space-y-4">
                  <div className="rounded-2xl border border-indigo-100/10 bg-slate-950/35 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-slate-300">
                        {t('dashboardCard.weeklyGoal.label')}
                      </span>
                      <span className="text-sm font-semibold">
                        {t('dashboardCard.weeklyGoal.value')}
                      </span>
                    </div>
                    <div className="mb-2 flex items-end justify-between">
                      <p className="text-4xl font-semibold">
                        {t('dashboardCard.weeklyGoal.progress')}
                      </p>
                      <p className="text-xs text-slate-400">
                        {t('dashboardCard.weeklyGoal.change')}
                      </p>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-4/5 rounded-full bg-indigo-300" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-indigo-100/10 bg-slate-950/35 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-slate-300">
                        {t('dashboardCard.masteredWords.label')}
                      </span>
                      <span className="text-sm font-semibold">
                        {t('dashboardCard.masteredWords.value')}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-11/12 rounded-full bg-indigo-300" />
                    </div>
                    <div className="mb-2 mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-sm text-slate-300">
                        <Trophy className="h-4 w-4" />
                        {t('dashboardCard.masteredWords.streakLabel')}
                      </span>
                      <span className="text-sm font-semibold">
                        {t('dashboardCard.masteredWords.streakValue')}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-3/5 rounded-full bg-indigo-300" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-indigo-100/10 bg-slate-950/35 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-sm text-slate-300">
                        {t('dashboardCard.completedLessons.label')}
                      </p>
                      <p className="font-semibold">
                        {t('dashboardCard.completedLessons.value')}
                      </p>
                    </div>
                    <div className="mb-3 h-2 rounded-full bg-white/10">
                      <div className="h-2 w-3/4 rounded-full bg-indigo-300" />
                    </div>
                    <p className="font-medium">
                      {t('dashboardCard.completedLessons.nextReview')}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1 text-sm text-slate-300">
                      <Clock3 className="h-4 w-4" />
                      {t('dashboardCard.completedLessons.nextSession')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-black/10 bg-white py-14">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 text-sm md:grid-cols-4 md:text-base">
            {socialProofItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/10 p-5"
              >
                <p className="mb-1 text-3xl font-semibold">{item.value}</p>
                <p className="text-zinc-700">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t('features.eyebrow')}
            </p>
            <h2 className="text-4xl leading-tight tracking-tight md:text-5xl">
              {t('features.title')}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const FeatureIcon = featureIcons[index] ?? Sparkles;

              return (
                <article
                  key={feature.title}
                  className="rounded-3xl border border-black/10 p-6"
                >
                  <FeatureIcon className="mb-4 h-7 w-7" />
                  <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-zinc-700">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="how-it-works"
          className="bg-slate-100 py-20 text-slate-900"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-indigo-700">
                {t('howItWorks.eyebrow')}
              </p>
              <h2 className="text-4xl leading-tight tracking-tight md:text-5xl">
                {t('howItWorks.title')}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
                {t('howItWorks.description')}
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((item) => (
                <article
                  key={item.step}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold tracking-wider text-white">
                      {item.step}
                    </span>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                  <p className="text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                {t('howItWorks.cta')}
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-20 md:grid-cols-2">
          <div className="rounded-3xl border border-black/10 p-8">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t('learningPaths.eyebrow')}
            </p>
            <h3 className="mb-4 text-3xl leading-tight">
              {t('learningPaths.title')}
            </h3>
            <ul className="space-y-3 text-zinc-700">
              {learningPaths.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-black/10 p-8">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t('outcomes.eyebrow')}
            </p>
            <h3 className="mb-4 text-3xl leading-tight">
              {t('outcomes.title')}
            </h3>
            <div className="space-y-4">
              {outcomes.map((item) => (
                <div key={item.week} className="rounded-2xl bg-zinc-50 p-4">
                  <p className="mb-1 text-sm text-zinc-500">{item.week}</p>
                  <p className="font-medium">{item.result}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-zinc-50 py-20">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="mb-12 max-w-3xl">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
                {t('testimonials.eyebrow')}
              </p>
              <h2 className="text-4xl leading-tight tracking-tight md:text-5xl">
                {t('testimonials.title')}
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="rounded-3xl border border-black/10 bg-white p-6"
                >
                  <div className="mb-3 flex gap-1 text-black">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mb-5 text-zinc-700">
                    &quot;{testimonial.content}&quot;
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-zinc-500">{testimonial.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t('faq.eyebrow')}
            </p>
            <h2 className="text-4xl leading-tight tracking-tight md:text-5xl">
              {t('faq.title')}
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-3xl border border-black/10 p-6"
              >
                <h3 className="mb-2 text-xl font-semibold">{faq.question}</h3>
                <p className="text-zinc-700">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-black py-20 text-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/70">
                {t('cta.eyebrow')}
              </p>
              <h2 className="max-w-2xl text-4xl leading-tight tracking-tight md:text-5xl">
                {t('cta.title')}
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90">
                {t('cta.primary')}
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <MessageCircle className="h-4 w-4" />
                {t('cta.secondary')}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
