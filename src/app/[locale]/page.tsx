import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import GullfossHero from '@/components/GullfossHero';
import GullfossIntro from '@/components/GullfossIntro';
import GullfossBasicInfo from '@/components/GullfossBasicInfo';
import GullfossHoursSection from '@/components/GullfossHoursSection';
import GullfossTicketsSection from '@/components/GullfossTicketsSection';
import TransportSection from '@/components/TransportSection';
import GullfossInfoSection from '@/components/GullfossInfoSection';
import GullfossRouteSection from '@/components/GullfossRouteSection';
import GullfossPhotoSpotsSection from '@/components/GullfossPhotoSpotsSection';
import HotelsSection from '@/components/HotelsSection';
import TopicLinks from '@/components/TopicLinks';
import GullfossFaqSection from '@/components/GullfossFaqSection';
import GullfossGallery from '@/components/GullfossGallery';
import GullfossReviews from '@/components/GullfossReviews';
import GullfossMapEmbed from '@/components/GullfossMapEmbed';
import Footer from '@/components/Footer';
import {
  buildAlternates,
  buildAttractionSchema,
  buildFaqSchema,
  getFaqTitle,
  getHomeFaq,
  getHomeSeo,
  getAbsoluteUrl,
  getLocalePath,
  siteConfig,
  type SiteLocale,
} from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getHomeSeo(locale as SiteLocale);
  const url = getAbsoluteUrl(getLocalePath(locale as SiteLocale));

  return {
    title: seo.title,
    description: seo.description,
    alternates: buildAlternates('', locale as SiteLocale),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: siteConfig.guideName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const siteLocale = locale as SiteLocale;
  const faqItems = getHomeFaq(siteLocale);
  const faqTitle = getFaqTitle(siteLocale);
  const attractionSchema = buildAttractionSchema(siteLocale);
  const faqSchema = buildFaqSchema(faqItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(attractionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main>
        <GullfossHero />
        <GullfossIntro />
        <GullfossBasicInfo />
        <GullfossHoursSection />
        <GullfossTicketsSection />
        <TransportSection />
        <GullfossInfoSection />
        <GullfossRouteSection />
        <GullfossPhotoSpotsSection />
        <HotelsSection />
        <TopicLinks locale={siteLocale} />
        <GullfossFaqSection title={faqTitle} items={faqItems} />
        <GullfossGallery />
        <GullfossReviews locale={siteLocale} />
        <GullfossMapEmbed />
      </main>
      <Footer />
    </>
  );
}
