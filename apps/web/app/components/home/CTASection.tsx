import { MessageCircle } from 'lucide-react';

interface CTASectionProps {
  eyebrow: string;
  title: string;
  primary: string;
  secondary: string;
}

export function CTASection({ eyebrow, title, primary, secondary }: CTASectionProps) {
  return (
    <section className="bg-slate-900 py-20 text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
            {eyebrow}
          </p>
          <h2 className="max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            {primary}
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            <MessageCircle className="h-4 w-4" />
            {secondary}
          </button>
        </div>
      </div>
    </section>
  );
}
