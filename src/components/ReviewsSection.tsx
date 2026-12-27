import { Star } from 'lucide-react';
import { REVIEWS } from '../data/products';
import { SafeImage } from './SafeImage';

export function ReviewsSection() {
  return (
    <section className="bg-dark-surface py-section-sm lg:py-section border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md text-electric-lime uppercase tracking-widest">
              COMMUNITY PROOF
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-pure-white uppercase">
              ATHLETE REVIEWS
            </h2>
          </div>
          <div className="self-start sm:self-auto flex items-center gap-gutter-sm bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm rounded-full">
            <Star className="w-4 h-4 text-neon-yellow fill-current" aria-hidden="true" />
            <span className="font-mono text-label-md text-pure-white tabular-nums">4.9 / 5.0</span>
            <span className="font-body text-body-sm text-dark-on-surface-variant">
              from 12,400+ athletes
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-dark-surface-container rounded-lg p-gutter-lg border border-dark-outline-variant flex flex-col justify-between gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-xs" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 text-electric-lime fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-body text-body-md text-dark-on-surface text-pretty">
                  {review.quote}
                </p>
              </div>
              <div className="flex items-center gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                <SafeImage
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border border-electric-lime shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg text-pure-white">
                    {review.name}
                  </span>
                  <span className="font-body text-body-sm text-electric-lime">
                    {review.role}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
