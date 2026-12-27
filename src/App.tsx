import { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  INITIAL_CART,
  formatPrice,
  type CartItem,
  type Category,
  type Product,
} from './data/products';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { CategoriesSection } from './components/CategoriesSection';
import { BestSellersSection } from './components/BestSellersSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PromoBanner } from './components/PromoBanner';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { AccountModal } from './components/AccountModal';

const CART_STORAGE_KEY = 'proteinx_cart_v1';
const NEWSLETTER_STORAGE_KEY = 'proteinx_newsletter_v1';
const PROMO_STORAGE_KEY = 'proteinx_promo_v1';
const MEMBER_STORAGE_KEY = 'proteinx_member_v1';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CART;
  } catch {
    return INITIAL_CART;
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    flavour?: string;
  }>({ product: null });
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [showAllFormulas, setShowAllFormulas] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [promoCode, setPromoCode] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PROMO_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [memberEmail, setMemberEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(MEMBER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (promoCode) {
        localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  }, [promoCode]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewState({ product: null });
        setCartOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'mission', 'categories', 'best-sellers', 'footer'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = useCallback(
    (product: Product, flavour: string) => {
      setCartItems((prev) => {
        const existingIndex = prev.findIndex(
          (i) => i.productId === product.id && i.flavour === flavour
        );
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            flavour,
            image: product.image,
            quantity: 1,
          },
        ];
      });
      showToast(`${product.name} (${formatPrice(product.price)}) added to cart`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId: string, flavour: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.flavour === flavour
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string, flavour: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.flavour === flavour))
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const scrollToShop = () => {
    const el = document.getElementById('best-sellers');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (category: Category) => {
    setSelectedCategoryId(category.id);
    setShowAllFormulas(false);
    scrollToShop();
  };

  const handleSelectCategoryById = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setShowAllFormulas(false);
    scrollToShop();
  };

  const handleViewAllFormulas = () => {
    setSelectedCategoryId(null);
    setShowAllFormulas(true);
    scrollToShop();
  };

  const handleClearFilter = () => {
    setSelectedCategoryId(null);
    setShowAllFormulas(false);
  };

  const handleApplyPromoCode = (code: string) => {
    setPromoCode(code);
    showToast(`Promo code ${code} applied (25% off in your bag)`);
  };

  const handleSubscribe = (email: string) => {
    setSubscribedEmail(email);
    try {
      localStorage.setItem(NEWSLETTER_STORAGE_KEY, email);
    } catch {
      // Ignore
    }
    showToast('Subscribed! Check your inbox for VOLT25.');
  };

  const handleSaveMember = (email: string | null) => {
    setMemberEmail(email);
    try {
      if (email) {
        localStorage.setItem(MEMBER_STORAGE_KEY, email);
        showToast('Signed in to Volt Club');
      } else {
        localStorage.removeItem(MEMBER_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body">
      <Navbar
        cartCount={totalCartCount}
        activeSection={activeSection}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectProduct={(product) => setQuickViewState({ product })}
        onSelectCategory={handleSelectCategoryById}
      />

      <main className="flex-1">
        <HeroSection
          onQuickView={(product) => setQuickViewState({ product })}
        />
        <MissionSection />
        <CategoriesSection
          onSelectCategory={handleSelectCategory}
          onViewAll={handleViewAllFormulas}
        />
        <BestSellersSection
          selectedCategoryId={selectedCategoryId}
          showAllFormulas={showAllFormulas}
          onClearFilter={handleClearFilter}
          onAddToCart={handleAddToCart}
          onQuickView={(product, flavour) => setQuickViewState({ product, flavour })}
        />
        <WhyChooseSection />
        <ReviewsSection />
        <PromoBanner onApplyPromoCode={handleApplyPromoCode} />
      </main>

      <Footer subscribedEmail={subscribedEmail} onSubscribe={handleSubscribe} />

      <QuickViewModal
        product={quickViewState.product}
        initialFlavour={quickViewState.flavour}
        onClose={() => setQuickViewState({ product: null })}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        promoCode={promoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={setPromoCode}
        onClearCart={handleClearCart}
      />

      <AccountModal
        open={accountOpen}
        memberEmail={memberEmail}
        onClose={() => setAccountOpen(false)}
        onSaveMember={handleSaveMember}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-gutter-lg right-gutter-lg z-50 bg-dark-surface-container-highest border border-electric-lime rounded-lg px-gutter-lg py-gutter-md flex items-center gap-gutter-md shadow-xl max-w-[calc(100vw-32px)]"
        >
          <CheckCircle2 className="w-5 h-5 text-electric-lime shrink-0" aria-hidden="true" />
          <span className="font-body text-body-md text-pure-white">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
