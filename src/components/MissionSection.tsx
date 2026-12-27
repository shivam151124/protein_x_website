import { BadgeCheck, FlaskConical } from 'lucide-react';
import { ASSETS } from '../data/products';
import { SafeImage } from './SafeImage';

export function MissionSection() {
  return (
    <section id="mission" className="bg-dark-surface py-section-sm lg:py-section border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
            <SafeImage
              src={ASSETS.mission}
              alt="Athletes training with battle ropes in a dark modern gym"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="font-mono text-label-md text-electric-lime uppercase tracking-widest">
            OUR MISSION
          </span>
          <h2 className="font-display text-display-md-mobile sm:text-display-md text-pure-white uppercase tracking-tight text-balance">
            MORE THAN PROTEIN. <span className="text-neon-yellow">IT&apos;S A LIFESTYLE.</span>
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            We built PROTEIN X to empower the next generation of lifters, runners, and creators. Every scoop is backed by transparent clinical dosing, clean sourcing, and flavors engineered to make daily discipline effortless.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
            <div className="bg-dark-surface-container rounded-md p-gutter-md border border-dark-outline-variant flex items-center gap-gutter-md">
              <BadgeCheck className="w-6 h-6 text-electric-lime shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-pure-white">Informed-Sport</span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Banned-substance free
                </span>
              </div>
            </div>
            <div className="bg-dark-surface-container rounded-md p-gutter-md border border-dark-outline-variant flex items-center gap-gutter-md">
              <FlaskConical className="w-6 h-6 text-neon-yellow shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-pure-white">Zero Amino Spiking</span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Full label transparency
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
