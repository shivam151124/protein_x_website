import { Leaf, ShieldCheck, Zap, Dumbbell } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/products';

function FeatureIcon({ icon, accent }: { icon: WhyChooseItem['icon']; accent: WhyChooseItem['accent'] }) {
  const colorClass = accent === 'yellow' ? 'text-neon-yellow' : 'text-electric-lime';
  const cls = `w-6 h-6 ${colorClass}`;
  switch (icon) {
    case 'leaf':
      return <Leaf className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'dumbbell':
      return <Dumbbell className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-dark-surface-container-low py-section-sm lg:py-section border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-md text-electric-lime uppercase tracking-widest">
            THE PROTEIN X STANDARD
          </span>
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-pure-white uppercase">
            WHY CHOOSE PROTEIN X?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-dark-surface-container rounded-lg p-gutter-lg border border-dark-outline-variant flex flex-col gap-gutter-md h-full"
            >
              <div className="w-12 h-12 rounded-md bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center">
                <FeatureIcon icon={item.icon} accent={item.accent} />
              </div>
              <h3 className="font-headline text-title-lg text-pure-white">{item.title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
