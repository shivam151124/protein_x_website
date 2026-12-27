import { useState, type FormEvent } from 'react';

interface FooterProps {
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function Footer({ subscribedEmail, onSubscribe }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    onSubscribe(cleaned);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-obsidian border-t border-dark-outline-variant py-section-sm lg:py-section">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          {/* Brand + About */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <a href="#home" className="flex items-center gap-gutter-sm self-start">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="8" fill="#C8FF00" />
                <path
                  d="M10 10L18 18L10 26M26 10L18 18L26 26"
                  stroke="#161F00"
                  strokeWidth="3.5"
                  strokeLinecap="square"
                />
              </svg>
              <span className="font-display text-headline-md text-pure-white tracking-tight">
                PROTEIN <span className="text-electric-lime">X</span>
              </span>
            </a>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Next-generation sports nutrition crafted for Gen Z athletes, lifters, and everyday movers. Lab-tested, zero fillers, 100% performance.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a
                href="#footer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center text-pure-white hover:border-electric-lime hover:text-electric-lime transition-colors duration-state-change"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a
                href="#footer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center text-pure-white hover:border-electric-lime hover:text-electric-lime transition-colors duration-state-change"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a
                href="#footer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center text-pure-white hover:border-electric-lime hover:text-electric-lime transition-colors duration-state-change"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-md">
            <h3 className="font-headline text-label-lg text-pure-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a href="#home" className="font-body text-body-sm text-dark-on-surface-variant hover:text-electric-lime transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#mission" className="font-body text-body-sm text-dark-on-surface-variant hover:text-electric-lime transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#best-sellers" className="font-body text-body-sm text-dark-on-surface-variant hover:text-electric-lime transition-colors">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#categories" className="font-body text-body-sm text-dark-on-surface-variant hover:text-electric-lime transition-colors">
                  Categories
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-headline text-label-lg text-pure-white uppercase tracking-wider">
              Support &amp; Contact
            </h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a href="#mission" className="font-body text-body-sm text-dark-on-surface-variant hover:text-electric-lime transition-colors">
                  FAQs &amp; Lab Reports
                </a>
              </li>
              <li>
                <a href="#footer" className="font-body text-body-sm text-dark-on-surface-variant hover:text-electric-lime transition-colors">
                  Shipping &amp; Returns
                </a>
              </li>
              <li className="font-body text-body-sm text-dark-on-surface-variant">
                support@proteinx.fit
              </li>
              <li className="font-body text-body-sm text-dark-on-surface-variant">
                740 Kinetic Way, Austin TX
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-headline text-label-lg text-pure-white uppercase tracking-wider">
              Join The Volt Club
            </h3>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Get early access to limited flavor drops and training guides.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                aria-label="Email address"
                className="w-full rounded-full bg-dark-surface-container-high border border-dark-outline-variant px-gutter-md py-gutter-sm text-pure-white placeholder-dark-on-surface-variant font-body text-body-sm focus:border-electric-lime focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="w-full bg-electric-lime text-on-electric-lime font-label text-label-md uppercase tracking-wider py-gutter-sm px-gutter-md rounded-full hover:bg-neon-yellow transition-colors duration-state-change"
              >
                SUBSCRIBE
              </button>
              {subscribedEmail && (
                <span className="font-body text-body-sm text-electric-lime">
                  Subscribed ({subscribedEmail})! Check your inbox for VOLT25.
                </span>
              )}
            </form>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 PROTEIN X Nutrition Inc. All rights reserved.
          </span>
          <div className="flex items-center gap-gutter-lg">
            <a href="#footer" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white transition-colors">
              Privacy Policy
            </a>
            <a href="#footer" className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
