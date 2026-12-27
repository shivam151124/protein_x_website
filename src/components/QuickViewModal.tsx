import { useState, useEffect } from 'react';
import { X, Check, Star } from 'lucide-react';
import { formatPrice, type Product } from '../data/products';
import { SafeImage } from './SafeImage';

interface QuickViewModalProps {
  product: Product | null;
  initialFlavour?: string;
  onClose: () => void;
  onAddToCart: (product: Product, flavour: string) => void;
}

export function QuickViewModal({
  product,
  initialFlavour,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedFlavour, setSelectedFlavour] = useState(
    initialFlavour ?? product?.defaultFlavour ?? ''
  );

  useEffect(() => {
    if (product) {
      setSelectedFlavour(initialFlavour ?? product.defaultFlavour);
    }
  }, [product, initialFlavour]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-gutter-md sm:p-gutter-lg"
    >
      <div className="bg-dark-surface-container-highest border border-dark-outline-variant rounded-xl max-w-2xl w-full p-gutter-lg sm:p-gutter-xl grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center max-h-[90vh] overflow-y-auto">
        <div className="sm:col-span-5 rounded-lg overflow-hidden bg-dark-surface-container-lowest">
          <SafeImage
            src={product.image}
            alt={product.alt}
            className="w-full aspect-square object-cover"
          />
        </div>

        <div className="sm:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm text-electric-lime uppercase">
                LAB-VERIFIED FORMULA
              </span>
              <h3 id="qv-title" className="font-headline text-headline-md text-pure-white">
                {product.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="w-9 h-9 shrink-0 rounded-full bg-dark-surface-container border border-dark-outline-variant text-pure-white hover:border-electric-lime hover:text-electric-lime flex items-center justify-center transition-colors"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-headline-sm text-neon-yellow tabular-nums">
              {formatPrice(product.price)}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-neon-yellow fill-current" aria-hidden="true" />
              <span className="font-mono text-label-sm text-pure-white tabular-nums">
                {product.rating}
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant">
            {product.quickViewDesc}
          </p>

          <ul className="flex flex-col gap-1.5">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2 font-body text-body-sm text-dark-on-surface"
              >
                <Check className="w-4 h-4 text-electric-lime shrink-0" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-dark-on-surface-variant uppercase">
              Flavour
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {product.flavours.map((flavour) => {
                const isSelected = selectedFlavour === flavour;
                return (
                  <button
                    key={flavour}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFlavour(flavour)}
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors ${
                      isSelected
                        ? 'bg-electric-lime text-on-electric-lime'
                        : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:border-electric-lime hover:text-pure-white'
                    }`}
                  >
                    {flavour}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, selectedFlavour || product.defaultFlavour);
              onClose();
            }}
            className="w-full bg-electric-lime text-on-electric-lime font-label text-label-lg uppercase py-gutter-md px-gutter-lg rounded-full hover:bg-neon-yellow active:scale-95 transition-all duration-state-change"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
