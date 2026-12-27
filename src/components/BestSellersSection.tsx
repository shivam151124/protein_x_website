import { useState } from 'react';
import { Star, Eye, X } from 'lucide-react';
import {
  ALL_CATALOG_PRODUCTS,
  BEST_SELLERS,
  CATEGORIES,
  formatPrice,
  type Product,
} from '../data/products';
import { SafeImage } from './SafeImage';

interface BestSellersSectionProps {
  selectedCategoryId: string | null;
  showAllFormulas: boolean;
  onClearFilter: () => void;
  onAddToCart: (product: Product, flavour: string) => void;
  onQuickView: (product: Product, flavour: string) => void;
}

export function BestSellersSection({
  selectedCategoryId,
  showAllFormulas,
  onClearFilter,
  onAddToCart,
  onQuickView,
}: BestSellersSectionProps) {
  const [selectedFlavours, setSelectedFlavours] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const product of ALL_CATALOG_PRODUCTS) {
      initial[product.id] = product.defaultFlavour;
    }
    return initial;
  });

  const activeCategory = selectedCategoryId
    ? CATEGORIES.find((c) => c.id === selectedCategoryId)
    : null;

  const displayedProducts = selectedCategoryId
    ? ALL_CATALOG_PRODUCTS.filter((p) => p.categoryId === selectedCategoryId)
    : showAllFormulas
      ? ALL_CATALOG_PRODUCTS
      : BEST_SELLERS;

  const heading = activeCategory
    ? activeCategory.name.toUpperCase()
    : showAllFormulas
      ? 'ALL FORMULAS'
      : 'BEST SELLERS';

  const kicker = activeCategory
    ? 'FILTERED BY CATEGORY'
    : showAllFormulas
      ? 'COMPLETE LINEUP'
      : 'ATHLETE FAVORITES';

  return (
    <section id="best-sellers" className="bg-dark-surface py-section-sm lg:py-section border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md text-electric-lime uppercase tracking-widest">
              {kicker}
            </span>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-pure-white uppercase">
                {heading}
              </h2>
              {(selectedCategoryId || showAllFormulas) && (
                <button
                  type="button"
                  onClick={onClearFilter}
                  className="inline-flex items-center gap-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant hover:border-electric-lime px-3 py-1 font-label text-label-sm text-dark-on-surface-variant hover:text-electric-lime uppercase transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Show Best Sellers
                </button>
              )}
            </div>
          </div>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            Select your flavour and stack your cart
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {displayedProducts.map((product) => {
            const activeFlavour = selectedFlavours[product.id] ?? product.defaultFlavour;
            return (
              <article
                key={product.id}
                className="bg-dark-surface-container rounded-lg p-gutter-md border border-dark-outline-variant hover:border-electric-lime transition-colors duration-card-hover flex flex-col gap-gutter-md h-full"
              >
                <div className="relative rounded-md overflow-hidden bg-dark-surface-container-lowest">
                  <SafeImage
                    src={product.image}
                    alt={product.alt}
                    className="w-full aspect-square object-cover"
                  />
                  {product.badge && (
                    <span
                      className={`absolute top-gutter-sm left-gutter-sm font-mono text-label-sm px-gutter-sm py-gutter-xs rounded-full ${
                        product.badge.tone === 'yellow'
                          ? 'bg-neon-yellow text-on-neon-yellow'
                          : 'bg-electric-lime text-on-electric-lime'
                      }`}
                    >
                      {product.badge.label}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-xs">
                      <Star className="w-4 h-4 text-neon-yellow fill-current" aria-hidden="true" />
                      <span className="font-mono text-label-sm text-pure-white tabular-nums">
                        {product.rating}
                      </span>
                      <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
                        ({product.reviewCount})
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-electric-lime tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-pure-white">
                    {product.name}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {product.shortSpec}
                  </p>
                </div>

                {/* Flavour Selectors */}
                <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label={`Flavours for ${product.name}`}>
                  {product.flavours.map((flavour) => {
                    const isSelected = activeFlavour === flavour;
                    return (
                      <button
                        key={flavour}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedFlavours((prev) => ({ ...prev, [product.id]: flavour }))
                        }
                        className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change ${
                          isSelected
                            ? 'bg-electric-lime text-on-electric-lime'
                            : 'bg-dark-surface-container-high text-dark-on-surface-variant border border-dark-outline-variant hover:border-electric-lime hover:text-pure-white'
                        }`}
                      >
                        {flavour}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-auto flex items-center gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, activeFlavour)}
                    className="flex-1 bg-electric-lime text-on-electric-lime font-label text-label-md uppercase tracking-wider py-gutter-sm px-gutter-md rounded-full hover:bg-neon-yellow active:scale-95 transition-all duration-state-change"
                  >
                    ADD TO CART
                  </button>
                  <button
                    type="button"
                    aria-label={`Quick view ${product.name}`}
                    onClick={() => onQuickView(product, activeFlavour)}
                    className="w-10 h-10 shrink-0 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-pure-white hover:border-electric-lime hover:text-electric-lime flex items-center justify-center transition-colors duration-state-change"
                  >
                    <Eye className="w-[18px] h-[18px]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
