import { Zap } from 'lucide-react';
import { HERO_STACK_PRODUCT, formatPrice, type Product } from '../data/products';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onQuickView: (product: Product) => void;
}

export function HeroSection({ onQuickView }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-obsidian border-b border-dark-outline-variant py-section-sm lg:py-section">
      {/* Energetic Kinetic SVG Grid Graphic */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1280 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path d="M900 -40L1280 340M760 -40L1280 480M620 -40L1280 620" stroke="#C8FF00" strokeWidth="1.5" />
        <path d="M0 640L440 200L640 400L1080 -40" stroke="#FAFF00" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="1020" cy="360" r="240" stroke="#353438" strokeWidth="1.5" />
        <circle cx="1020" cy="360" r="160" stroke="#C8FF00" strokeWidth="1" strokeDasharray="4 6" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start bg-dark-surface-container-high border border-dark-outline-variant px-gutter-md py-gutter-xs rounded-full">
            <span className="w-2 h-2 rounded-full bg-electric-lime" aria-hidden="true" />
            <span className="font-mono text-label-sm text-electric-lime uppercase tracking-wider">
              NEXT-GEN PERFORMANCE LAB
            </span>
          </div>

          <h1 className="font-display text-[40px] leading-[44px] sm:text-display-lg text-pure-white uppercase tracking-tight text-balance">
            FUEL YOUR GRIND. <span className="text-electric-lime">UNLEASH YOUR POTENTIAL.</span>
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Clean, cold-filtered whey isolates, micronized creatine, and clinical-dose pre-workouts engineered for athletes who demand zero fillers and maximum output.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#best-sellers"
              className="inline-flex items-center justify-center gap-gutter-sm bg-electric-lime text-on-electric-lime font-label text-label-lg uppercase tracking-wider px-gutter-xl py-gutter-md rounded-full hover:bg-neon-yellow hover:text-on-neon-yellow active:scale-95 transition-all duration-state-change ease-state-change"
            >
              <span>SHOP NOW</span>
              <Zap className="w-[18px] h-[18px] fill-current" aria-hidden="true" />
            </a>

            <a
              href="#categories"
              className="inline-flex items-center justify-center gap-gutter-sm bg-dark-surface-container-high text-pure-white border border-dark-outline-variant font-label text-label-lg uppercase tracking-wider px-gutter-xl py-gutter-md rounded-full hover:border-electric-lime hover:text-electric-lime active:scale-95 transition-colors duration-state-change ease-state-change"
            >
              <span>EXPLORE PRODUCTS</span>
            </a>
          </div>

          {/* Performance Proof Strip */}
          <div className="grid grid-cols-3 gap-gutter-md sm:gap-gutter-lg pt-gutter-lg border-t border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-headline-md text-electric-lime tabular-nums">27G</span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">Pure Whey Isolate</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-headline-md text-neon-yellow tabular-nums">0G</span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">Added Sugar</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-headline-md text-pure-white tabular-nums">100%</span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">Lab-Tested Purity</span>
            </div>
          </div>
        </div>

        {/* Right Visual Column */}
        <div className="lg:col-span-6 relative">
          <button
            type="button"
            onClick={() => onQuickView(HERO_STACK_PRODUCT)}
            aria-label="Quick view Ignite Whey + Pre-Stack bundle"
            className="w-full text-left group relative rounded-xl overflow-hidden border border-dark-outline-variant hover:border-electric-lime bg-dark-surface-container transition-colors duration-card-hover block"
          >
            <SafeImage
              src={HERO_STACK_PRODUCT.image}
              alt={HERO_STACK_PRODUCT.alt}
              className="w-full aspect-[4/3] object-cover group-hover:scale-[1.03] transition-transform duration-card-hover"
            />
            <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md sm:bottom-gutter-lg sm:left-gutter-lg sm:right-gutter-lg bg-obsidian/95 backdrop-blur-sm border border-dark-outline-variant group-hover:border-electric-lime/70 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-neon-yellow uppercase">
                  {HERO_STACK_PRODUCT.categoryLabel}
                </span>
                <span className="font-headline text-title-lg text-pure-white">
                  {HERO_STACK_PRODUCT.name}
                </span>
              </div>
              <span className="font-mono text-mono-md text-electric-lime tabular-nums shrink-0">
                {formatPrice(HERO_STACK_PRODUCT.price)}
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
