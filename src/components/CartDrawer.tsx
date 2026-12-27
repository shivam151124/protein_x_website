import { useState, type FormEvent } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Tag, CheckCircle2 } from 'lucide-react';
import { formatPrice, type CartItem } from '../data/products';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promoCode: string | null;
  onClose: () => void;
  onUpdateQty: (productId: string, flavour: string, delta: number) => void;
  onRemoveItem: (productId: string, flavour: string) => void;
  onApplyPromo: (code: string | null) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  promoCode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  if (!open) return null;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = promoCode === 'VOLT25' ? 0.25 : 0;
  const discountAmount = subtotal * discountRate;
  const total = Math.max(0, subtotal - discountAmount);

  const handlePromoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'VOLT25') {
      onApplyPromo('VOLT25');
      setPromoInput('');
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try VOLT25 for 25% off.');
    }
  };

  const handleCheckout = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    setPromoError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm flex justify-end"
    >
      <div className="bg-dark-surface-container-low border-l border-dark-outline-variant w-full max-w-md h-full flex flex-col">
        {/* Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag className="w-5 h-5 text-electric-lime" aria-hidden="true" />
            <h2 className="font-headline text-headline-sm text-pure-white uppercase">
              Your Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-pure-white hover:border-electric-lime hover:text-electric-lime flex items-center justify-center transition-colors"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {orderConfirmed ? (
            <div className="my-auto flex flex-col items-center text-center gap-gutter-md py-gutter-xl">
              <div className="w-16 h-16 rounded-full bg-electric-lime/15 border border-electric-lime flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-electric-lime" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-headline-md text-pure-white uppercase">
                Order Received
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs">
                Your demo stack order is confirmed. Ready to get back to fueling your grind?
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="bg-electric-lime text-on-electric-lime font-label text-label-md uppercase tracking-wider px-gutter-xl py-gutter-sm rounded-full hover:bg-neon-yellow transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="my-auto flex flex-col items-center text-center gap-gutter-md py-gutter-xl">
              <ShoppingBag className="w-10 h-10 text-dark-on-surface-variant opacity-50" aria-hidden="true" />
              <p className="font-headline text-title-lg text-pure-white">Your bag is empty</p>
              <p className="font-body text-body-sm text-dark-on-surface-variant max-w-xs">
                Pick a flavour from our best sellers to build your performance stack.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="bg-electric-lime text-on-electric-lime font-label text-label-md uppercase tracking-wider px-gutter-xl py-gutter-sm rounded-full hover:bg-neon-yellow transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.flavour}`}
                className="bg-dark-surface-container border border-dark-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-md object-cover shrink-0 bg-dark-surface-container-lowest"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-headline text-body-md font-semibold text-pure-white truncate">
                      {item.name}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemoveItem(item.productId, item.flavour)}
                      className="text-dark-on-surface-variant hover:text-dark-error transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    {item.flavour}
                  </span>
                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center gap-2 bg-dark-surface-container-high border border-dark-outline-variant rounded-full px-1 py-0.5">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => onUpdateQty(item.productId, item.flavour, -1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-pure-white hover:bg-electric-lime hover:text-on-electric-lime transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-label-sm text-pure-white tabular-nums min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => onUpdateQty(item.productId, item.flavour, 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-pure-white hover:bg-electric-lime hover:text-on-electric-lime transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="font-mono text-body-md font-bold text-electric-lime tabular-nums">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {!orderConfirmed && items.length > 0 && (
          <div className="border-t border-dark-outline-variant bg-obsidian p-gutter-lg flex flex-col gap-gutter-md">
            {/* Promo Code Form */}
            {promoCode ? (
              <div className="flex items-center justify-between bg-electric-lime/10 border border-electric-lime/40 rounded-md px-3 py-2">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-electric-lime" aria-hidden="true" />
                  <span className="font-mono text-label-sm text-electric-lime">
                    {promoCode} APPLIED (25% OFF)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onApplyPromo(null)}
                  className="font-label text-label-sm text-dark-on-surface-variant hover:text-pure-white uppercase"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder="Promo code (try VOLT25)"
                    aria-label="Promo code"
                    className="flex-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant px-gutter-md py-2 text-pure-white placeholder-dark-on-surface-variant font-body text-body-sm focus:border-electric-lime focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-dark-surface-container-high border border-dark-outline-variant hover:border-electric-lime px-gutter-md py-2 font-label text-label-sm text-pure-white hover:text-electric-lime uppercase transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <span className="font-body text-body-sm text-dark-error">{promoError}</span>
                )}
              </form>
            )}

            <div className="flex flex-col gap-1.5 text-body-sm font-body">
              <div className="flex justify-between text-dark-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono text-pure-white tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-electric-lime">
                  <span>Discount (VOLT25)</span>
                  <span className="font-mono tabular-nums">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-dark-on-surface-variant">
                <span>Express Shipping</span>
                <span className="font-mono text-electric-lime">FREE</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-dark-outline-variant">
                <span className="font-headline text-title-lg text-pure-white uppercase">Total</span>
                <span className="font-mono text-headline-sm text-neon-yellow tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-electric-lime text-on-electric-lime font-label text-label-lg uppercase tracking-wider py-gutter-md px-gutter-lg rounded-full hover:bg-neon-yellow active:scale-95 transition-all duration-state-change"
            >
              Checkout · {formatPrice(total)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
