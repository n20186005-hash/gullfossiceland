import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopicPage from '@/components/TopicPage';
import {
  buildAlternates,
  buildBreadcrumbSchema,
  buildFaqSchema,
  getAbsoluteUrl,
  getLocalePath,
  siteConfig,
  type SiteLocale,
} from '@/lib/site';
import { getAllTopics, getTopic, getTopicTrail } from '@/lib/topics';

const SLUG = 'visitor-center' as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const topic = getTopic(locale as SiteLocale, SLUG);
  const url = getAbsoluteUrl(getLocalePath(locale as SiteLocale, `/${SLUG}`));

  return {
    title: topic.title,
    description: topic.description,
    alternates: buildAlternates(`/${SLUG}`, locale as SiteLocale),
    openGraph: {
      title: topic.title,
      description: topic.description,
      url,
      siteName: siteConfig.guideName,
      type: 'article',
    },
  };
}

export default async function VisitorCenterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const topic = getTopic(locale as SiteLocale, SLUG);
  const related = getAllTopics(locale as SiteLocale).filter((item) => item.slug !== SLUG);
  const breadcrumb = buildBreadcrumbSchema(locale as SiteLocale, getTopicTrail(locale as SiteLocale, topic));
  const faq = buildFaqSchema(topic.faq);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Header />
      <TopicPage locale={locale as SiteLocale} content={topic} related={related} />
      <Footer />
    </>
  );
}
