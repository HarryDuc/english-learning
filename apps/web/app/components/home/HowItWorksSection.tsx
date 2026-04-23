import type { StepItem } from './types';

interface HowItWorksSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  steps: StepItem[];
}

export function HowItWorksSection({ eyebrow, title, description, cta, steps }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-600">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {description}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition hover:shadow-lg"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {item.step}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            {cta}
          </button>
        </div>
      </div>
    </section>
  );
}
