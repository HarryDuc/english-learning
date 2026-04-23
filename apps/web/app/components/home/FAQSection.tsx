import type { FaqItem } from './types';

interface FAQSectionProps {
  eyebrow: string;
  title: string;
  faqs: FaqItem[];
}

export function FAQSection({ eyebrow, title, faqs }: FAQSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-600">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6"
            >
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{faq.question}</h3>
              <p className="text-slate-600">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
