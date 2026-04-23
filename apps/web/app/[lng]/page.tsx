import { getT } from 'next-i18next/server';
import {
  ScrollHeader,
  HeroSection,
  FeaturesSection,
  LearningLevelsSection,
  HowItWorksSection,
  TestimonialsSection,
  FAQSection,
  CTASection,
} from '../components/home';
import type {
  FeatureItem,
  StepItem,
  TestimonialItem,
  FaqItem,
  LevelItem,
} from '../components/home';

export default async function HomePage({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  const { t } = await getT('home', { lng });

  const features = t('features.items', {
    returnObjects: true,
  }) as FeatureItem[];
  const steps = t('howItWorks.steps', {
    returnObjects: true,
  }) as StepItem[];
  const testimonials = t('testimonials.items', {
    returnObjects: true,
  }) as TestimonialItem[];
  const faqs = t('faq.items', { returnObjects: true }) as FaqItem[];
  const levels = t('learningLevels.levels', { returnObjects: true }) as LevelItem[];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <ScrollHeader
        lng={lng}
        navHome={t('nav.home')}
        navCourses={t('nav.courses')}
        navCommunity={t('nav.community')}
        navBlog={t('nav.blog')}
        navLogin={t('nav.login')}
        navStartLearning={t('nav.startLearning')}
      />
      
      <main className="pt-16">
        <HeroSection
          badge={t('hero.badge')}
          titleLine1={t('hero.title.line1')}
          titleLine2={t('hero.title.line2')}
          titleHighlight={t('hero.title.highlight')}
          description={t('hero.description')}
          primaryCta={t('hero.primaryCta')}
          secondaryCta={t('hero.secondaryCta')}
          socialProof={t('hero.socialProof')}
        />
        <FeaturesSection
          eyebrow={t('features.eyebrow')}
          title={t('features.title')}
          features={features}
        />
        <LearningLevelsSection
          eyebrow={t('learningLevels.eyebrow')}
          title={t('learningLevels.title')}
          cta={t('learningLevels.cta')}
          levels={levels}
        />
        <HowItWorksSection
          eyebrow={t('howItWorks.eyebrow')}
          title={t('howItWorks.title')}
          description={t('howItWorks.description')}
          cta={t('howItWorks.cta')}
          steps={steps}
        />
        <TestimonialsSection
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          testimonials={testimonials}
        />
        <FAQSection
          eyebrow={t('faq.eyebrow')}
          title={t('faq.title')}
          faqs={faqs}
        />
        <CTASection
          eyebrow={t('cta.eyebrow')}
          title={t('cta.title')}
          primary={t('cta.primary')}
          secondary={t('cta.secondary')}
        />
      </main>
    </div>
  );
}
