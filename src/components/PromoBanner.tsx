import { ArrowRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface PromoBannerProps {
  onApplyPromoCode: (code: string) => void;
}

export function PromoBanner({ onApplyPromoCode }: PromoBannerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('VOLT25').catch(() => {});
    }
    setCopied(true);
    onApplyPromoCode('VOLT25');
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section className="bg-dark-surface-container-low py-section-sm lg:py-section">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin">
        <div className="relative overflow-hidden rounded-xl bg-electric-lime text-on-electric-lime p-gutter-lg sm:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={handleCopyCode}
              title="Click to copy and apply VOLT25 in your bag"
              className="inline-flex items-center gap-gutter-sm self-start bg-obsidian text-neon-yellow hover:bg-charcoal font-mono text-label-sm uppercase px-gutter-md py-gutter-xs rounded-full tracking-wider transition-colors"
            >
              <span>LIMITED OFFER · 25% OFF FIRST ORDER · CODE: VOLT25</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-electric-lime" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              )}
            </button>
            <h2 className="font-display text-display-md-mobile sm:text-display-md text-on-electric-lime uppercase tracking-tight">
              YOUR FITNESS JOURNEY STARTS HERE.
            </h2>
            <p className="font-body text-body-lg text-on-electric-lime max-w-prose">
              Build your custom 3-product stack today and unlock 25% off plus free express shipping on your first order.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href="#best-sellers"
              className="inline-flex items-center justify-center gap-gutter-sm bg-obsidian text-pure-white font-label text-label-lg uppercase tracking-wider px-gutter-xl py-gutter-md rounded-full hover:bg-charcoal active:scale-95 transition-all duration-state-change"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-[18px] h-[18px] text-electric-lime" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
