import { useState, useEffect, useRef } from 'react';
import { Search, User, ShoppingBag, X, Menu, ArrowUpRight } from 'lucide-react';
import { ALL_CATALOG_PRODUCTS, CATEGORIES, formatPrice, type Product } from '../data/products';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  cartCount: number;
  activeSection: string;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (categoryId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'mission', label: 'About Us', href: '#mission' },
  { id: 'best-sellers', label: 'Shop', href: '#best-sellers' },
  { id: 'categories', label: 'Categories', href: '#categories' },
  { id: 'footer', label: 'Contact', href: '#footer' },
];

export function Navbar({
  cartCount,
  activeSection,
  onOpenCart,
  onOpenAccount,
  onSelectProduct,
  onSelectCategory,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matchingProducts = trimmed
    ? ALL_CATALOG_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.shortSpec.toLowerCase().includes(trimmed) ||
          p.flavours.some((f) => f.toLowerCase().includes(trimmed))
      )
    : ALL_CATALOG_PRODUCTS.slice(0, 4);

  const matchingCategories = trimmed
    ? CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(trimmed) || c.tagline.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <header className="sticky top-0 z-40 bg-obsidian/95 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-lime rounded-sm shrink-0"
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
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

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-lg lg:gap-gutter-xl">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap ${
                  isActive
                    ? 'text-electric-lime'
                    : 'text-dark-on-surface-variant hover:text-pure-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            aria-label="Search supplements"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-state-change ${
              searchOpen
                ? 'bg-electric-lime text-on-electric-lime border-electric-lime'
                : 'bg-dark-surface-container-high text-dark-on-surface border-dark-outline-variant hover:border-electric-lime hover:text-electric-lime'
            }`}
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" aria-hidden="true" /> : <Search className="w-[18px] h-[18px]" aria-hidden="true" />}
          </button>

          <button
            type="button"
            aria-label="User account"
            onClick={onOpenAccount}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-electric-lime hover:text-electric-lime transition-colors duration-state-change"
          >
            <User className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={`Open shopping cart with ${cartCount} items`}
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-electric-lime hover:text-electric-lime transition-colors duration-state-change"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span
              role="status"
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-gutter-xs rounded-full bg-electric-lime text-on-electric-lime font-mono text-label-sm tabular-nums"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-electric-lime hover:text-electric-lime transition-colors duration-state-change"
          >
            {mobileMenuOpen ? <X className="w-[18px] h-[18px]" aria-hidden="true" /> : <Menu className="w-[18px] h-[18px]" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-page-margin-mobile py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`font-label text-label-lg uppercase tracking-wider py-2 px-3 rounded-md transition-colors ${
                activeSection === link.id
                  ? 'bg-dark-surface-container-high text-electric-lime'
                  : 'text-dark-on-surface-variant hover:text-pure-white hover:bg-dark-surface-container'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      {/* Expandable Search Bar & Live Results */}
      {searchOpen && (
        <div className="border-t border-dark-outline-variant bg-dark-surface-container-low">
          <div className="max-w-7xl mx-auto px-page-margin-mobile sm:px-page-margin py-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <Search className="w-5 h-5 text-electric-lime shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search whey isolate, creatine, pre-workout, flavours..."
                className="w-full bg-transparent border-0 text-dark-on-surface placeholder-dark-on-surface-variant font-body text-body-md focus:outline-none focus:ring-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="font-label text-label-md text-dark-on-surface-variant hover:text-pure-white uppercase shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="font-label text-label-md text-dark-on-surface-variant hover:text-pure-white uppercase shrink-0"
              >
                Close
              </button>
            </div>

            {/* Live Search Results */}
            <div className="border-t border-dark-outline-variant pt-gutter-md">
              {matchingProducts.length === 0 && matchingCategories.length === 0 ? (
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  No formulas found for &ldquo;{query}&rdquo;. Try searching for Whey, Creatine, Pre-Workout, or BCAA.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  {matchingCategories.length > 0 && (
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="font-mono text-label-sm text-dark-on-surface-variant uppercase mr-1">
                        Categories:
                      </span>
                      {matchingCategories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            onSelectCategory(cat.id);
                            setSearchOpen(false);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant px-3 py-1 font-label text-label-sm text-pure-white hover:border-electric-lime hover:text-electric-lime transition-colors"
                        >
                          {cat.name}
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}

                  {matchingProducts.length > 0 && (
                    <div>
                      <p className="font-mono text-label-sm text-electric-lime uppercase mb-gutter-sm">
                        {trimmed ? `Matching Formulas (${matchingProducts.length})` : 'Popular Formulas'}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                        {matchingProducts.map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              onSelectProduct(product);
                              setSearchOpen(false);
                            }}
                            className="flex items-center gap-gutter-md text-left bg-dark-surface-container border border-dark-outline-variant hover:border-electric-lime rounded-lg p-2.5 transition-colors"
                          >
                            <SafeImage
                              src={product.image}
                              alt={product.alt}
                              className="w-12 h-12 rounded-sm object-cover shrink-0 bg-dark-surface-container-lowest"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="font-headline text-body-md font-semibold text-pure-white truncate">
                                {product.name}
                              </div>
                              <div className="font-mono text-label-sm text-electric-lime tabular-nums">
                                {formatPrice(product.price)}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
