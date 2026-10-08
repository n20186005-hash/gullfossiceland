import { useTranslations } from 'next-intl';
import { ATTRACTION, getRatingNote, type SiteLocale } from '@/lib/site';

function Stars({ value }: { value: number }) {
  const full = Math.round(value);

  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={i <= full ? '#f0b429' : 'var(--border-color)'}
          stroke="none"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function GullfossReviews({ locale }: { locale: SiteLocale }) {
  const t = useTranslations('reviews');
  const tMap = useTranslations('mapSection');
  const { rating } = ATTRACTION;

  return (
    <section id="reviews" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <div
          className="rounded-xl p-6 sm:p-8 mb-8"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex flex-wrap items-center gap-4 mb-3">
            <span className="font-display text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {rating.value.toFixed(1)}
            </span>
            <Stars value={rating.value} />
          </div>
          <p className="text-base mb-2" style={{ color: 'var(--text-secondary)' }}>
            {rating.reviewCount.toLocaleString('en-US')} {t('reviewsOnGoogle')}
          </p>
          <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>
            {getRatingNote(locale)} · {rating.sourceLabel}
          </p>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
            {t('declaration')}
          </p>

          <div className="flex justify-start">
            <a
              href={tMap('openMapsUrl')}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
              style={{ color: 'var(--accent)', border: '1px solid var(--accent)' }}
            >
              <span>{t('moreReviews')}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="group-hover:translate-x-1 transition-transform"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
