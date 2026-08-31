import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  Sparkles, 
  Filter, 
  Check, 
  ShoppingBag, 
  Coffee, 
  Waves,
  ArrowUp,
  Flame,
  Clock
} from 'lucide-react';
import { 
  MenuItem, 
  CartItem, 
  Order, 
  CategoryId, 
  OrderStatus, 
  OrderType 
} from './types';
import { MENU_ITEMS, CATEGORIES } from './data/menuData';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryNav } from './components/CategoryNav';
import { MenuItemCard } from './components/MenuItemCard';
import { ItemCustomizeModal } from './components/ItemCustomizeModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { DailySpecials } from './components/DailySpecials';
import { BeachCafeStory } from './components/BeachCafeStory';
import { LocationHours } from './components/LocationHours';
import { Footer } from './components/Footer';

export default function App() {
  // Persistence for Cart & Orders
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('driftwood_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('driftwood_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('driftwood_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('driftwood_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  // Navigation and Filter States
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'popular' | 'vegan' | 'gf' | 'drinks' | 'food'>('all');

  // Modals & Drawers States
  const [itemToCustomize, setItemToCustomize] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutMeta, setCheckoutMeta] = useState<{
    orderType: OrderType;
    promoCode: string;
    discount: number;
    tip: number;
  }>({
    orderType: 'takeaway',
    promoCode: '',
    discount: 0,
    tip: 0
  });

  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Section Refs
  const menuRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  // Back to top scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  // Cart Totals
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.totalPrice, 0), [cart]);

  // Counts by category for tabs
  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: MENU_ITEMS.length };
    CATEGORIES.forEach(c => {
      if (c.id !== 'all') {
        counts[c.id] = MENU_ITEMS.filter(item => item.category === c.id).length;
      }
    });
    return counts;
  }, []);

  // Filtered Menu Items
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      // Category check
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      // Search query check
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchTags = item.tags.some(t => t.toLowerCase().includes(query));
        if (!matchName && !matchDesc && !matchTags) return false;
      }

      // Dietary filter check
      if (dietaryFilter === 'popular' && !item.isPopular && !item.isSpecial) return false;
      if (dietaryFilter === 'vegan' && !item.tags.some(t => t.includes('Vegan') || t.includes('Plant'))) return false;
      if (dietaryFilter === 'gf' && !item.tags.some(t => t.includes('Gluten-Free') || t.includes('GF'))) return false;
      if (dietaryFilter === 'drinks' && item.type !== 'drink') return false;
      if (dietaryFilter === 'food' && item.type !== 'food') return false;

      return true;
    });
  }, [activeCategory, searchQuery, dietaryFilter]);

  // Featured and Specials
  const featuredItems = useMemo(() => {
    return MENU_ITEMS.filter(i => i.isSpecial || i.isPopular);
  }, []);

  // Handlers for Cart
  const handleAddToCart = (cartItem: CartItem) => {
    setCart(prev => {
      // Check if exact same item with exact customizations already exists
      const existingIdx = prev.findIndex(item => 
        item.menuItem.id === cartItem.menuItem.id &&
        item.unitPrice === cartItem.unitPrice &&
        JSON.stringify(item.customizations) === JSON.stringify(cartItem.customizations)
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + cartItem.quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty,
          totalPrice: updated[existingIdx].unitPrice * newQty
        };
        return updated;
      } else {
        return [...prev, cartItem];
      }
    });

    showToast(`Added "${cartItem.menuItem.name}" to your bag 🌊`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultCartItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      menuItem: item,
      customizations: {
        size: item.availableSizes ? item.availableSizes[0] : undefined,
        temperature: item.availableTemperatures ? item.availableTemperatures[0] : undefined,
        milk: item.availableMilks ? item.availableMilks[0] : undefined,
        breadChoice: item.availableBreadChoices ? item.availableBreadChoices[0] : undefined
      },
      unitPrice: item.price,
      quantity: 1,
      totalPrice: item.price
    };

    handleAddToCart(defaultCartItem);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              totalPrice: item.unitPrice * newQty
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleProceedToCheckout = (cartData: {
    orderType: OrderType;
    promoCode: string;
    discount: number;
    tipPercentage: number;
    customTip: number;
  }) => {
    const subtotal = cart.reduce((acc, item) => acc + item.totalPrice, 0);
    const tip = cartData.customTip > 0 ? cartData.customTip : (subtotal - cartData.discount) * (cartData.tipPercentage / 100);

    setCheckoutMeta({
      orderType: cartData.orderType,
      promoCode: cartData.promoCode,
      discount: cartData.discount,
      tip: Math.max(0, tip)
    });

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setTrackingOrder(newOrder);
    showToast(`🎉 Order #${newOrder.orderNumber} placed successfully!`);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => 
      prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o)
    );
    if (trackingOrder && trackingOrder.id === orderId) {
      setTrackingOrder(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleReorder = (pastOrder: Order) => {
    pastOrder.items.forEach(it => {
      handleAddToCart({
        ...it,
        id: `${it.menuItem.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
      });
    });
    setIsCartOpen(true);
    showToast(`Re-added ${pastOrder.items.length} items from Order #${pastOrder.orderNumber}!`);
  };

  // Scroll helpers
  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToStory = () => {
    storyRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToLocation = () => {
    locationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#4A3728] flex flex-col selection:bg-[#E6D5C3] selection:text-[#4A3728]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#4A3728] text-[#FDF8F1] px-5 py-3 border border-[#D9C5B2]/30 flex items-center gap-3 font-sans text-xs uppercase tracking-wider font-semibold animate-in slide-in-from-bottom-5 duration-200">
          <span className="w-2 h-2 rounded-full bg-[#D9C5B2] animate-ping shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Bar */}
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        activeOrders={orders}
        onOpenTracker={(ord) => setTrackingOrder(ord || orders[0])}
        onOpenHistory={() => setIsOrderHistoryOpen(true)}
        onScrollToMenu={scrollToMenu}
        onScrollToStory={scrollToStory}
        onScrollToLocation={scrollToLocation}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Hero Section */}
      <HeroBanner
        onOrderNow={scrollToMenu}
        onSelectFeatureItem={(item) => setItemToCustomize(item)}
        featuredItems={featuredItems}
      />

      {/* Daily Specials Section */}
      <DailySpecials
        specials={featuredItems}
        onSelectItem={(item) => setItemToCustomize(item)}
        onQuickAdd={(item) => handleQuickAdd(item)}
      />

      {/* Sticky Category Navigator */}
      <div ref={menuRef} className="scroll-mt-20">
        <CategoryNav
          activeCategory={activeCategory}
          onSelectCategory={(id) => {
            setActiveCategory(id);
          }}
          countsByCategory={countsByCategory}
        />
      </div>

      {/* Main Menu Grid & Filters Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full">
        
        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-[#F9F3EA] p-4 border border-[#4A3728]/15">
          {/* Dietary Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 font-sans">
            <span className="text-[10px] font-bold text-[#7A6453] uppercase tracking-[0.2em] flex items-center gap-1 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5 text-[#4A3728]" />
              Filter:
            </span>

            {[
              { id: 'all', label: 'All Items' },
              { id: 'popular', label: 'Popular' },
              { id: 'drinks', label: 'Drinks Only' },
              { id: 'food', label: 'Bakery & Brunch' },
              { id: 'vegan', label: 'Plant-Based' },
              { id: 'gf', label: 'Gluten-Free' },
            ].map(f => (
              <button
                key={f.id}
                id={`dietary-filter-${f.id}`}
                onClick={() => setDietaryFilter(f.id as any)}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  dietaryFilter === f.id
                    ? 'bg-[#4A3728] text-[#FDF8F1]'
                    : 'bg-[#FDF8F1] text-[#7A6453] hover:text-[#4A3728] border border-[#4A3728]/15'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search Result Counter / Reset */}
          <div className="flex items-center justify-between sm:justify-end gap-3 font-sans text-xs text-[#7A6453]">
            <span>
              Showing <strong>{filteredMenuItems.length}</strong> items
            </span>
            {(searchQuery || dietaryFilter !== 'all' || activeCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setDietaryFilter('all');
                  setActiveCategory('all');
                }}
                className="text-[#4A3728] font-bold uppercase tracking-wider hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredMenuItems.length === 0 ? (
          <div className="py-20 text-center bg-[#F9F3EA] border border-[#4A3728]/15 p-8">
            <div className="w-12 h-12 rounded-full bg-[#E6D5C3] flex items-center justify-center mx-auto mb-4 text-[#4A3728]">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="font-serif-heading text-2xl font-bold text-[#4A3728]">
              No items match your search
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#7A6453] mt-1 max-w-sm mx-auto mb-6">
              Try clearing your search keyword or switching dietary filters to discover our full menu.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setActiveCategory('all');
              }}
              className="px-6 py-2.5 bg-[#4A3728] text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold hover:opacity-90 transition-all"
            >
              Show All Menu Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMenuItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onCustomize={(i) => setItemToCustomize(i)}
                onQuickAdd={(i) => handleQuickAdd(i)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Floating Bottom Cart Bar for Mobile */}
      {cartCount > 0 && !isCartOpen && !isCheckoutOpen && (
        <div className="fixed bottom-4 inset-x-4 z-40 sm:hidden">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3.5 px-5 bg-[#4A3728] text-[#FDF8F1] font-sans font-bold text-xs uppercase tracking-[0.15em] shadow-2xl flex items-center justify-between border border-[#D9C5B2]/30 active:scale-98 transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#D9C5B2] text-[#4A3728] text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
              <span>View Cart</span>
            </div>
            <span className="font-serif-heading font-bold text-sm text-[#D9C5B2]">
              ${cartTotal.toFixed(2)}
            </span>
          </button>
        </div>
      )}

      {/* Cafe Story Section */}
      <div ref={storyRef}>
        <BeachCafeStory />
      </div>

      {/* Location & Hours Section */}
      <div ref={locationRef}>
        <LocationHours />
      </div>

      {/* Footer */}
      <Footer onScrollToMenu={scrollToMenu} />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-40 p-3 bg-[#FDF8F1] text-[#4A3728] border border-[#4A3728]/20 shadow-md hover:bg-[#E6D5C3] transition-all"
          title="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Item Customization Modal */}
      <ItemCustomizeModal
        item={itemToCustomize}
        isOpen={Boolean(itemToCustomize)}
        onClose={() => setItemToCustomize(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout & Payment Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        orderType={checkoutMeta.orderType}
        promoCode={checkoutMeta.promoCode}
        discount={checkoutMeta.discount}
        tip={checkoutMeta.tip}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Live Order Tracker Modal */}
      <OrderTrackerModal
        order={trackingOrder}
        isOpen={Boolean(trackingOrder)}
        onClose={() => setTrackingOrder(null)}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onReorder={handleReorder}
      />

      {/* Past Orders History Modal */}
      <OrderHistoryModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
        orders={orders}
        onSelectOrder={(ord) => setTrackingOrder(ord)}
        onReorder={handleReorder}
      />

    </div>
  );
}
