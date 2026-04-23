import { Star } from 'lucide-react';
import type { TestimonialItem } from './types';

interface TestimonialsSectionProps {
  eyebrow: string;
  title: string;
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ eyebrow, title, testimonials }: TestimonialsSectionProps) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-600">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="mb-6 text-slate-600">
                &quot;{testimonial.content}&quot;
              </p>
              <div>
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
