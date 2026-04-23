import { ChevronRight, Play, Sparkles, Star } from 'lucide-react';

interface HeroSectionProps {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  socialProof: string;
}

export function HeroSection({
  badge,
  titleLine1,
  titleLine2,
  titleHighlight,
  description,
  primaryCta,
  secondaryCta,
  socialProof,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left content */}
        <div className="flex flex-col justify-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-blue-100 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
            <Sparkles className="h-4 w-4 text-blue-500" />
            {badge}
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            {titleLine1}<br />
            {titleLine2}<br />
            <span className="font-serif italic text-blue-600">{titleHighlight}</span>
          </h1>

          {/* Description */}
          <p className="max-w-lg text-lg text-slate-600">
            {description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-700">
              {primaryCta}
              <ChevronRight className="h-5 w-5" />
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                <Play className="h-4 w-4 fill-blue-600 text-blue-600" />
              </div>
              {secondaryCta}
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-blue-600"
                  style={{
                    backgroundImage: `linear-gradient(${45 + i * 30}deg, #60a5fa, #2563eb)`,
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-slate-600">{socialProof}</span>
          </div>
        </div>

        {/* Right content - Hero Image */}
        <div className="relative flex items-center justify-center">
          {/* Background decorative elements */}
          <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl" />
          <div className="absolute bottom-10 left-0 h-48 w-48 rounded-full bg-purple-100/50 blur-3xl" />
          
          {/* Main image */}
          <div className="relative">
            <img
              src="/home-t.png"
              alt="Student learning English"
              className="h-auto w-full max-w-[600px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
