import { ChevronRight, Zap } from 'lucide-react';
import type { LevelItem } from './types';

interface LearningLevelsSectionProps {
  eyebrow: string;
  title: string;
  cta: string;
  levels: LevelItem[];
}

export function LearningLevelsSection({ eyebrow, title, cta, levels }: LearningLevelsSectionProps) {
  const colors = [
    'text-blue-600 bg-blue-600',
    'text-emerald-500 bg-emerald-500',
    'text-emerald-500 bg-emerald-500', 
    'text-amber-500 bg-amber-500',
    'text-purple-500 bg-purple-500'
  ];
  
  const dotColors = [
    'bg-blue-600',
    'bg-emerald-500',
    'bg-emerald-500',
    'bg-amber-500',
    'bg-purple-500'
  ];

  return (
    <section id="levels" className="bg-slate-50 py-20">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-12 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm text-slate-600">
              <Zap className="h-4 w-4 text-blue-500" />
              {eyebrow}
            </div>
            <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              {title}
            </h2>
          </div>
          <div className="flex items-end justify-start lg:justify-end">
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
              {cta}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Level Timeline */}
        <div className="relative">
          {/* Progress bar */}
          <div className="absolute left-0 right-0 top-6 h-1 rounded-full bg-slate-200">
            <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-blue-500 via-blue-400 to-emerald-400" />
          </div>
          
          <div className="relative grid grid-cols-5 gap-4">
            {levels.map((level, index) => (
              <div key={level.code} className="flex flex-col items-center text-center">
                <div className={`z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white ${index < 3 ? 'bg-white' : 'bg-slate-100'}`}>
                  <div className={`h-4 w-4 rounded-full ${dotColors[index]}`} />
                </div>
                <p className={`text-lg font-bold ${colors[index].split(' ')[0]}`}>{level.code}</p>
                <p className="text-sm text-slate-500">{level.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
