import { Link } from '@/i18n/navigation';
import { getTopicUi, type TopicContent } from '@/lib/topics';
import type { SiteLocale } from '@/lib/site';

const contentSources = {
  en: ['Parking and access', 'Lower path', 'Stairs'],
  zh: ['停车与通行', '下层步道', '连接楼梯'],
  is: ['Bílastæði og aðgengi', 'Neðri stígur', 'Stigi'],
  da: ['Parkering og adgang', 'Nedre sti', 'Trappe'],
};

type Props = {
  locale: SiteLocale;
  content: TopicContent;
  related: TopicContent[];
};

export default function TopicPage({ locale, content, related }: Props) {
  const ui = getTopicUi(locale);

  return (
    <main
      className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
      style={{ background: 'var(--bg-primary)' }}
    >
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          <li>
            <Link href="/" style={{ color: 'var(--accent)' }} className="hover:underline">
              Gullfoss
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li style={{ color: 'var(--text-secondary)' }}>{content.navLabel}</li>
        </ol>
      </nav>

      <h1
        className="font-display text-3xl sm:text-4xl font-bold mb-4"
        style={{ color: 'var(--text-primary)' }}
      >
        {content.h1}
      </h1>
      <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

      <div className="space-y-4 mb-10">
        {content.intro.map((paragraph, index) => (
          <p
            key={index}
            className="text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {paragraph}
          </p>
        ))}
      </div>

      <section className="mb-10">
        <h2
          className="font-display text-xl sm:text-2xl font-semibold mb-4"
          style={{ color: 'var(--text-primary)' }}
        >
          {ui.factsTitle}
        </h2>
        <dl
          className="rounded-xl overflow-hidden"
          style={{ border: '1px solid var(--border-color)' }}
        >
          {content.facts.map((fact, index) => (
            <div
              key={fact.label}
              className="flex flex-col sm:flex-row sm:justify-between gap-1 px-4 py-3"
              style={{
                background: index % 2 === 0 ? 'var(--card-bg)' : 'var(--bg-secondary)',
                borderTop: index === 0 ? 'none' : '1px solid var(--border-color)',
              }}
            >
              <dt className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {fact.label}
              </dt>
              <dd className="text-sm" style={{ color: 'var(--text-primary)' }}>
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {content.sections.map((section) => (
        <section key={section.heading} className="mb-10">
          <h2
            className="font-display text-xl sm:text-2xl font-semibold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {section.heading}
          </h2>
          <div className="space-y-3">
            {section.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}

      <section className="mb-10">
        <h2
          className="font-display text-xl sm:text-2xl font-semibold mb-4"
          style={{ color: 'var(--text-primary)' }}
        >
          {ui.faqTitle}
        </h2>
        <div className="space-y-4">
          {content.faq.map((item) => (
            <div
              key={item.question}
              className="rounded-xl p-5"
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
            >
              <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                {item.question}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs mb-10" style={{ color: 'var(--text-muted)' }}>
        {ui.updatedLabel}: {content.updatedNote}
        <br />
        <a className="underline" href="https://www.nattura.is/en/visit/gullfoss">{contentSources[locale][0]}</a>
        {' · '}
        <a className="underline" href="https://ust.is/umhverfisstofnun/frettir/stok-frett/2017/11/04/Gongustig-vid-Gullfoss-lokad-The-lower-footpath-at-Gullfoss-waterfall-has-been-closed/">{contentSources[locale][1]} (2017)</a>
        {' · '}
        <a className="underline" href="https://ust.is/umhverfisstofnun/frettir/stok-frett/2022/02/08/Mikill-snjor-a-gongustigum-vid-Gullfoss/">{contentSources[locale][2]} (2022)</a>
      </p>

      {related.length > 0 && (
        <section className="mb-10">
          <h2
            className="font-display text-xl sm:text-2xl font-semibold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {ui.relatedTitle}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}` as any}
                className="block rounded-xl p-5 transition-shadow hover:shadow-md"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
              >
                <h3 className="font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                  {item.navLabel}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {item.navDesc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium"
        style={{ color: 'var(--accent)' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        {ui.backToHome}
      </Link>
    </main>
  );
}
