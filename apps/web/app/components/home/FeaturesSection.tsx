import { MessageCircle, Target, BarChart3, Smartphone, Sparkles } from 'lucide-react';
import type { FeatureItem } from './types';

const featureIcons = [MessageCircle, Target, BarChart3, Smartphone] as const;
const iconBgColors = ['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500'];

interface FeaturesSectionProps {
  eyebrow: string;
  title: string;
  features: FeatureItem[];
}

export function FeaturesSection({ eyebrow, title, features }: FeaturesSectionProps) {
  return (
    <section id="features" className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-20 text-white">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <Sparkles className="h-4 w-4" />
              {eyebrow}
            </div>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              {title}
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const FeatureIcon = featureIcons[index] ?? Sparkles;
            
            return (
              <article
                key={feature.title}
                className="group rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition hover:bg-white/10"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${iconBgColors[index]}`}>
                  <FeatureIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
