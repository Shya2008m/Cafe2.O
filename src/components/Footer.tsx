import React, { useState } from 'react';
import { Coffee, Waves, ArrowRight, Heart, CheckCircle2, Instagram, Facebook, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export const Footer: React.FC<{ onScrollToMenu: () => void }> = ({ onScrollToMenu }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#4A3728] text-[#FDF8F1] border-t border-[#4A3728]">
      {/* Newsletter / Beach Club Bar */}
      <div className="border-b border-[#D9C5B2]/20 py-10 bg-[#3A2B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-7 space-y-1">
              <div className="flex items-center gap-2 font-sans text-[10px] font-bold text-[#D9C5B2] uppercase tracking-[0.25em]">
                <Waves className="w-4 h-4" />
                <span>Driftwood Members Club</span>
              </div>
              <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#FDF8F1]">
                Join our coastal community for a complimentary morning pastry.
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#D9C5B2]">
                Receive weekend surf forecasts, seasonal syrup drops, and exclusive invitations.
              </p>
            </div>

            <div className="md:col-span-5 font-sans">
              {subscribed ? (
                <div className="p-3 bg-[#D9C5B2]/20 border border-[#D9C5B2]/40 flex items-center gap-2.5 text-[#FDF8F1] text-xs font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#D9C5B2]" />
                  <span>Welcome aboard. Check your inbox for your complimentary pastry voucher.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 text-xs px-4 py-3 bg-[#4A3728] border border-[#D9C5B2]/30 text-[#FDF8F1] placeholder:text-[#D9C5B2]/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-[#D9C5B2] hover:bg-[#E6D5C3] text-[#4A3728] font-bold text-xs uppercase tracking-[0.15em] shrink-0 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#3A2B1F] flex items-center justify-center border border-[#D9C5B2]/30">
                <Coffee className="w-4 h-4 text-[#D9C5B2]" />
              </div>
              <span className="font-serif-heading text-xl font-bold tracking-wider text-[#FDF8F1]">
                DRIFTWOOD
              </span>
            </div>
            <p className="font-sans text-xs text-[#D9C5B2]/80 leading-relaxed">
              Oceanfront coffee roastery, French bakery, and fresh coastal kitchen located steps away from Surfers Bay.
            </p>
            <div className="flex items-center gap-3 pt-2 text-[#D9C5B2]">
              <a href="#" className="p-2 rounded-full bg-[#3A2B1F] hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-[#3A2B1F] hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-[#3A2B1F] hover:text-white transition-colors">
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Menu Col */}
          <div className="space-y-2.5 font-sans">
            <h4 className="font-bold text-[10px] uppercase tracking-[0.25em] text-[#D9C5B2]">
              Quick Order
            </h4>
            <ul className="space-y-1.5 text-xs text-[#D9C5B2]/80">
              <li><button onClick={onScrollToMenu} className="hover:text-white transition-colors">Salted Caramel Driftwood Latte</button></li>
              <li><button onClick={onScrollToMenu} className="hover:text-white transition-colors">Ocean Mist Cloud Cold Brew</button></li>
              <li><button onClick={onScrollToMenu} className="hover:text-white transition-colors">Surfer’s Truffle Sourdough</button></li>
              <li><button onClick={onScrollToMenu} className="hover:text-white transition-colors">Blue Wave Açaí Bowl</button></li>
              <li><button onClick={onScrollToMenu} className="hover:text-white transition-colors">Cardamom Morning Bun</button></li>
            </ul>
          </div>

          {/* Sourcing & Ethics */}
          <div className="space-y-2.5 font-sans">
            <h4 className="font-bold text-[10px] uppercase tracking-[0.25em] text-[#D9C5B2]">
              Coastal Sourcing
            </h4>
            <ul className="space-y-1.5 text-xs text-[#D9C5B2]/80">
              <li>100% Direct-Trade Single Origin</li>
              <li>Regenerative Organic Dairy & Oat</li>
              <li>Compostable Marine-Safe Plant Fiber</li>
              <li>1% for Surfers Bay Cleanups</li>
              <li>French Butter Dawn Lamination</li>
            </ul>
          </div>

          {/* Hours & Location */}
          <div className="space-y-2.5 font-sans">
            <h4 className="font-bold text-[10px] uppercase tracking-[0.25em] text-[#D9C5B2]">
              Oceanfront Location
            </h4>
            <div className="text-xs text-[#D9C5B2]/80 space-y-1">
              <p className="text-[#FDF8F1] font-medium">{CAFE_INFO.address}</p>
              <p>{CAFE_INFO.phone}</p>
              <p className="pt-2 text-[#D9C5B2]/60">
                Mon–Fri: {CAFE_INFO.hours.weekdays}<br />
                Sat–Sun: {CAFE_INFO.hours.weekends}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-[#D9C5B2]/20 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans text-xs text-[#D9C5B2]/60">
          <p>© {new Date().getFullYear()} Driftwood Coastal Cafe & Roastery. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with ocean breezes and specialty beans.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
