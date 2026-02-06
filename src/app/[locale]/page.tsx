import { Hero } from '@/components/marketing/Hero';
import { ValueStrip } from '@/components/marketing/ValueStrip';
import { AudiencesSection } from '@/components/marketing/AudiencesSection';
import { ProductSpotlight } from '@/components/marketing/ProductSpotlight';
import { AppExperience } from '@/components/marketing/AppExperience';
import { DayInLifeTimeline } from '@/components/marketing/DayInLifeTimeline';
import { TrustBadges } from '@/components/marketing/TrustBadges';
import { KnowledgeTeaser } from '@/components/marketing/KnowledgeTeaser';
import { HomeFAQ } from '@/components/marketing/HomeFAQ';
import { CTABlock } from '@/components/marketing/CTABlock';
import { Testimonials } from '@/components/marketing/Testimonials';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SIBIONICS – ניטור גלוקוז מתמשך חכם',
  description: 'חיישן CGM מתקדם למשך 14 ימים. ניטור גלוקוז רציף, ללא כיול, עם אפליקציה חכמה. מתאים לניהול סוכרת ולאורח חיים בריא.',
  openGraph: {
    title: 'SIBIONICS – ניטור גלוקוז מתמשך חכם',
    description: 'חיישן CGM מתקדם למשך 14 ימים. ניטור גלוקוז רציף, ללא כיול, עם אפליקציה חכמה.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <AudiencesSection />
      <ProductSpotlight />
      <AppExperience />
      <DayInLifeTimeline />
      <TrustBadges />
      <KnowledgeTeaser />
      <Testimonials />
      <HomeFAQ />
      <CTABlock />
    </>
  );
}
