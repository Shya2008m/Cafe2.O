import React from 'react';
import { 
  Coffee, 
  ShoppingBag, 
  Clock, 
  MapPin, 
  Waves, 
  Search, 
  Sun,
  Menu as MenuIcon, 
  X,
  History
} from 'lucide-react';
import { Order } from '../types';
import { CAFE_INFO } from '../data/menuData';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  activeOrders: Order[];
  onOpenTracker: (order?: Order) => void;
  onOpenHistory: () => void;
  onScrollToMenu: () => void;
  onScrollToStory: () => void;
  onScrollToLocation: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  activeOrders,
  onOpenTracker,
  onOpenHistory,
  onScrollToMenu,
  onScrollToStory,
  onScrollToLocation,
  searchQuery,
  onSearchChange
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [showSearchInput, setShowSearchInput] = React.useState(false);

  const activeOrder = activeOrders.find(o => o.status !== 'completed' && o.status !== 'cancelled');

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F1]/95 backdrop-blur-md border-b border-[#4A3728]/10 transition-all duration-300">
      {/* Top Coastal Ticker */}
      <div className="bg-[#4A3728] text-[#FDF8F1] text-[11px] py-2 px-4 hidden md:block border-b border-[#4A3728]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-sans uppercase tracking-[0.2em]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#D9C5B2] font-medium">
              <Waves className="w-3.5 h-3.5 text-[#D9C5B2]" />
              Surf: {CAFE_INFO.surfReport.height} {CAFE_INFO.surfReport.condition}
            </span>
            <span className="text-[#D9C5B2]/40">•</span>
            <span className="flex items-center gap-1 text-[#FDF8F1]/90">
              <Sun className="w-3.5 h-3.5 text-[#D9C5B2]" />
              Water {CAFE_INFO.surfReport.waterTemp}
            </span>
            <span className="text-[#D9C5B2]/40">•</span>
            <span className="text-[#FDF8F1]/90 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#D9C5B2]" />
              Open: {CAFE_INFO.hours.weekdays}
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#D9C5B2]">
            <span className="flex items-center gap-1 hover:text-[#FDF8F1] transition-colors cursor-pointer" onClick={onScrollToLocation}>
              <MapPin className="w-3.5 h-3.5 text-[#D9C5B2]" />
              {CAFE_INFO.address}
            </span>
            <span className="text-[#D9C5B2]/40">|</span>
            <span className="text-[#D9C5B2] font-medium tracking-[0.2em]">
              Beachside Service & Roastery
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer group select-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-full bg-[#4A3728] flex items-center justify-center text-[#FDF8F1] shadow-xs group-hover:scale-105 transition-transform duration-200 border border-[#D9C5B2]/30">
              <Coffee className="w-5 h-5 text-[#D9C5B2]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif-heading text-2xl font-bold tracking-[0.18em] uppercase text-[#4A3728]">
                  Driftwood
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#A8927F] font-sans font-semibold hidden sm:inline">
                  Roastery
                </span>
              </div>
              <p className="text-[10px] text-[#7A6453] uppercase tracking-[0.25em] font-sans">
                Coastal Cafe & Bakery
              </p>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-10 font-sans text-xs uppercase tracking-[0.2em] font-medium text-[#4A3728]">
            <button 
              onClick={onScrollToMenu}
              id="nav-menu-link"
              className="hover:text-[#4A3728] pb-1 border-b border-transparent hover:border-[#4A3728] transition-all"
            >
              The Menu
            </button>
            <button 
              onClick={() => {
                onScrollToMenu();
              }}
              id="nav-specials-link"
              className="hover:text-[#4A3728] pb-1 border-b border-transparent hover:border-[#4A3728] transition-all flex items-center gap-1.5 text-[#4A3728]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9C5B2]"></span>
              Specials
            </button>
            <button 
              onClick={onScrollToStory}
              id="nav-story-link"
              className="hover:text-[#4A3728] pb-1 border-b border-transparent hover:border-[#4A3728] transition-all"
            >
              The Roast
            </button>
            <button 
              onClick={onScrollToLocation}
              id="nav-location-link"
              className="hover:text-[#4A3728] pb-1 border-b border-transparent hover:border-[#4A3728] transition-all"
            >
              Locations
            </button>
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-3">
            {/* Search Toggle */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-[#F9F3EA] rounded-full px-3.5 py-1.5 border border-[#4A3728]/15 w-48 sm:w-64 transition-all">
                  <Search className="w-4 h-4 text-[#7A6453] mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search menu..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    autoFocus
                    className="bg-transparent text-xs text-[#4A3728] focus:outline-none w-full placeholder:text-[#A8927F] font-sans"
                  />
                  <button 
                    onClick={() => {
                      setShowSearchInput(false);
                      onSearchChange('');
                    }}
                    className="text-[#7A6453] hover:text-[#4A3728]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  id="nav-search-btn"
                  onClick={() => {
                    setShowSearchInput(true);
                    onScrollToMenu();
                  }}
                  className="p-2 rounded-full text-[#4A3728] hover:bg-[#F9F3EA] transition-colors"
                  title="Search Menu"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Active Order Pill / Order Tracker */}
            {activeOrder && (
              <button
                id="nav-active-order-pill"
                onClick={() => onOpenTracker(activeOrder)}
                className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] font-sans text-[11px] uppercase tracking-wider font-semibold hover:bg-[#E6D5C3] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9C5B2] animate-ping"></span>
                <span>Order #{activeOrder.orderNumber}</span>
              </button>
            )}

            {/* Past Orders History Button */}
            <button
              id="nav-order-history-btn"
              onClick={onOpenHistory}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-[#4A3728] hover:bg-[#F9F3EA] rounded-full transition-colors font-sans text-xs uppercase tracking-widest font-medium"
              title="Recent Orders"
            >
              <History className="w-4 h-4" />
              <span className="hidden xl:inline">History</span>
            </button>

            {/* Cart Button with Editorial Aesthetic */}
            <button
              id="nav-cart-btn"
              onClick={onOpenCart}
              className="flex items-center gap-2 px-4 py-2 bg-[#4A3728] text-[#FDF8F1] hover:opacity-90 active:scale-98 transition-all font-sans text-xs uppercase tracking-widest font-medium"
            >
              <span className="w-2 h-2 bg-[#D9C5B2] rounded-full"></span>
              <span>Cart ({cartCount})</span>
              {cartCount > 0 && (
                <span className="hidden sm:inline text-[#D9C5B2] border-l border-[#D9C5B2]/30 pl-2">
                  ${cartTotal.toFixed(2)}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#4A3728] hover:bg-[#F9F3EA]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FDF8F1] border-b border-[#4A3728]/10 px-4 pt-2 pb-6 space-y-3 shadow-md">
          <div className="bg-[#F9F3EA] p-3 text-xs text-[#4A3728] flex items-center justify-between border border-[#4A3728]/10">
            <span className="flex items-center gap-1.5 font-sans uppercase tracking-wider text-[10px]">
              <Waves className="w-3.5 h-3.5 text-[#4A3728]" /> Surf: {CAFE_INFO.surfReport.height}
            </span>
            <span className="text-[10px] uppercase font-sans tracking-widest text-[#7A6453]">Open 06:30 — 18:30</span>
          </div>

          <button
            onClick={() => {
              onScrollToMenu();
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-[#4A3728] font-sans text-xs uppercase tracking-widest hover:bg-[#F9F3EA] flex items-center justify-between border-b border-[#4A3728]/10"
          >
            <span>The Menu</span>
            <span className="text-[10px] text-[#A8927F]">Explore →</span>
          </button>

          <button
            onClick={() => {
              onScrollToStory();
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-[#4A3728] font-sans text-xs uppercase tracking-widest hover:bg-[#F9F3EA] border-b border-[#4A3728]/10"
          >
            The Roast & Heritage
          </button>

          <button
            onClick={() => {
              onScrollToLocation();
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-[#4A3728] font-sans text-xs uppercase tracking-widest hover:bg-[#F9F3EA] border-b border-[#4A3728]/10"
          >
            Hours & Location
          </button>

          <button
            onClick={() => {
              onOpenHistory();
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 text-[#4A3728] font-sans text-xs uppercase tracking-widest hover:bg-[#F9F3EA] flex items-center justify-between"
          >
            <span>Order History</span>
            <History className="w-4 h-4 text-[#7A6453]" />
          </button>

          {activeOrder && (
            <button
              onClick={() => {
                onOpenTracker(activeOrder);
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-[#4A3728] text-[#FDF8F1] font-sans text-xs uppercase tracking-widest text-center font-bold mt-2"
            >
              Track Active Order #{activeOrder.orderNumber}
            </button>
          )}
        </div>
      )}
    </header>
  );
};
