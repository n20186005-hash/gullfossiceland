import { Link } from '@/i18n/navigation';
import { getAllTopics, getTopicUi } from '@/lib/topics';
import type { SiteLocale } from '@/lib/site';

export default function TopicLinks({ locale }: { locale: SiteLocale }) {
  const ui = getTopicUi(locale);
  const topics = getAllTopics(locale);

  return (
    <section id="plan" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {ui.relatedTitle}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="grid sm:grid-cols-2 gap-5">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/${topic.slug}` as any}
              className="block rounded-xl p-6 transition-shadow hover:shadow-md"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <h3 className="font-display text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                {topic.navLabel}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                {topic.navDesc}
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--accent)' }}>
                {ui.readMore}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
