import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, type Category } from '../data/products';
import { SafeImage } from './SafeImage';

interface CategoriesSectionProps {
  onSelectCategory: (category: Category) => void;
  onViewAll: () => void;
}

export function CategoriesSection({ onSelectCategory, onViewAll }: CategoriesSectionProps) {
  const topRow = CATEGORIES.filter((c) => c.row === 'top');
  const bottomRow = CATEGORIES.filter((c) => c.row === 'bottom');

  return (
    <section id="categories" className="bg-dark-surface-container-low py-section-sm lg:py-section border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md text-electric-lime uppercase tracking-widest">
              SHOP BY GOAL
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-pure-white uppercase">
              PRODUCT CATEGORIES
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="self-start sm:self-auto font-label text-label-lg text-electric-lime hover:text-neon-yellow uppercase tracking-wider inline-flex items-center gap-gutter-xs transition-colors"
          >
            <span>VIEW ALL FORMULAS</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* 12-column balanced grid: Top 4 span 3 cols each, Bottom 3 span 4 cols each on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {topRow.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="lg:col-span-3 text-left group bg-dark-surface-container rounded-lg p-gutter-md border border-dark-outline-variant hover:border-electric-lime hover:-translate-y-1 transition-all duration-card-hover ease-card-hover flex flex-col gap-gutter-md h-full"
            >
              <div className="rounded-md overflow-hidden bg-dark-surface-container-lowest w-full">
                <SafeImage
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-card-hover"
                />
              </div>
              <div className="flex items-center justify-between gap-gutter-sm w-full mt-auto">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-pure-white group-hover:text-electric-lime transition-colors duration-state-change">
                    {cat.name}
                  </h3>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    {cat.tagline}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-electric-lime shrink-0" aria-hidden="true" />
              </div>
            </button>
          ))}

          {bottomRow.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="lg:col-span-4 text-left group bg-dark-surface-container rounded-lg p-gutter-md border border-dark-outline-variant hover:border-electric-lime hover:-translate-y-1 transition-all duration-card-hover ease-card-hover flex items-center gap-gutter-md h-full"
            >
              <SafeImage
                src={cat.image}
                alt={cat.alt}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-md object-cover shrink-0 bg-dark-surface-container-lowest"
              />
              <div className="flex-1 flex items-center justify-between gap-gutter-sm min-w-0">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h3 className="font-headline text-title-lg text-pure-white group-hover:text-electric-lime transition-colors duration-state-change">
                    {cat.name}
                  </h3>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    {cat.tagline}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-electric-lime shrink-0" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
