import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Waves, 
  UtensilsCrossed, 
  Car, 
  Store,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { CartItem, OrderType } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (cartData: {
    orderType: OrderType;
    promoCode: string;
    discount: number;
    tipPercentage: number;
    customTip: number;
  }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout
}) => {
  const [orderType, setOrderType] = useState<OrderType>('takeaway');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountRate?: number; fixedDiscount?: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [tipOption, setTipOption] = useState<number | 'custom'>(18);
  const [customTipValue, setCustomTipValue] = useState<string>('');

  if (!isOpen) return null;

  // Subtotal calculation
  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);

  // Promo Calculation
  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountRate) {
      discount = subtotal * appliedPromo.discountRate;
    } else if (appliedPromo.fixedDiscount) {
      discount = Math.min(subtotal, appliedPromo.fixedDiscount);
    }
  }

  // Tip Calculation
  let tipAmount = 0;
  if (tipOption === 'custom') {
    tipAmount = parseFloat(customTipValue) || 0;
  } else {
    tipAmount = (subtotal - discount) * (tipOption / 100);
  }
  if (tipAmount < 0) tipAmount = 0;

  // Tax calculation (8.75% coastal state/local)
  const tax = Math.max(0, (subtotal - discount) * 0.0875);
  const finalTotal = Math.max(0, subtotal - discount + tax + tipAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();

    if (code === 'BEACHVIBES') {
      setAppliedPromo({ code, discountRate: 0.15 });
      setPromoInput('');
    } else if (code === 'DRIFTWOOD') {
      setAppliedPromo({ code, fixedDiscount: 3.00 });
      setPromoInput('');
    } else if (code === 'SURFCLUB') {
      setAppliedPromo({ code, discountRate: 0.20 });
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try "BEACHVIBES" for 15% off!');
    }
  };

  const handleProceed = () => {
    onProceedToCheckout({
      orderType,
      promoCode: appliedPromo ? appliedPromo.code : '',
      discount,
      tipPercentage: typeof tipOption === 'number' ? tipOption : 0,
      customTip: tipOption === 'custom' ? tipAmount : 0
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#4A3728]/60 backdrop-blur-xs flex justify-end">
      <div 
        id="cart-drawer-panel"
        className="w-full max-w-md bg-[#FDF8F1] h-full shadow-2xl flex flex-col justify-between border-l border-[#4A3728]/15 animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#FDF8F1] border-b border-[#4A3728]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#4A3728] text-[#FDF8F1] flex items-center justify-center border border-[#D9C5B2]/30">
              <ShoppingBag className="w-4 h-4 text-[#D9C5B2]" />
            </div>
            <div>
              <h2 className="font-serif-heading text-xl font-bold uppercase tracking-wider text-[#4A3728]">
                Your Order Bag
              </h2>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#7A6453]">
                {items.length === 0 ? 'Empty bag' : `${items.reduce((s, i) => s + i.quantity, 0)} items selected`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={onClearCart}
                title="Clear Bag"
                className="p-2 text-[#7A6453] hover:text-[#4A3728] rounded hover:bg-[#F9F3EA] text-xs transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              id="close-cart-btn"
              onClick={onClose}
              className="p-2 text-[#4A3728] hover:bg-[#F9F3EA] rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-[#7A6453]">
            <div className="w-16 h-16 rounded-full bg-[#F9F3EA] border border-[#4A3728]/15 flex items-center justify-center mb-4 text-[#4A3728]">
              <Waves className="w-8 h-8 text-[#4A3728]" />
            </div>
            <h3 className="font-serif-heading text-2xl font-bold text-[#4A3728] mb-2">
              Your bag is empty
            </h3>
            <p className="font-sans text-xs text-[#7A6453] max-w-xs mb-6">
              Add your favorite seaside espresso, morning pastries, or coastal brunch items.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-[#4A3728] text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold hover:opacity-90 shadow-xs transition-all"
            >
              Explore Menu
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
            
            {/* Order Fulfillment Type Selection */}
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2">
                Fulfillment Method
              </label>
              <div className="grid grid-cols-2 gap-2 font-sans">
                <button
                  type="button"
                  onClick={() => setOrderType('takeaway')}
                  className={`p-2.5 border text-left flex items-center gap-2.5 transition-all ${
                    orderType === 'takeaway'
                      ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                      : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                  }`}
                >
                  <Store className="w-4 h-4 text-[#D9C5B2] shrink-0" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider leading-tight">Bar Pickup</div>
                    <div className="text-[10px] opacity-80">Prep ~6-10 min</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('beach-delivery')}
                  className={`p-2.5 border text-left flex items-center gap-2.5 transition-all ${
                    orderType === 'beach-delivery'
                      ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                      : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                  }`}
                >
                  <Waves className="w-4 h-4 text-[#D9C5B2] shrink-0" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider leading-tight">Beach Drop</div>
                    <div className="text-[10px] opacity-80">To Lifeguard Tower</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('dine-in')}
                  className={`p-2.5 border text-left flex items-center gap-2.5 transition-all ${
                    orderType === 'dine-in'
                      ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                      : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                  }`}
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#D9C5B2] shrink-0" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider leading-tight">Patio Deck</div>
                    <div className="text-[10px] opacity-80">Table Service</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('curbside')}
                  className={`p-2.5 border text-left flex items-center gap-2.5 transition-all ${
                    orderType === 'curbside'
                      ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                      : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                  }`}
                >
                  <Car className="w-4 h-4 text-[#D9C5B2] shrink-0" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider leading-tight">Curbside</div>
                    <div className="text-[10px] opacity-80">Drive-up Spot</div>
                  </div>
                </button>
              </div>
            </div>

            {/* List of Cart Items */}
            <div className="space-y-3">
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453]">
                Items In Bag ({items.length})
              </label>
              
              {items.map((cartItem) => (
                <div
                  key={cartItem.id}
                  className="p-3.5 bg-[#F9F3EA] border border-[#4A3728]/15 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <img
                      src={cartItem.menuItem.image}
                      alt={cartItem.menuItem.name}
                      className="w-14 h-14 object-cover shrink-0 border border-[#4A3728]/10 bg-[#E6D5C3]"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif-heading font-bold text-sm text-[#4A3728] leading-tight">
                        {cartItem.menuItem.name}
                      </h4>
                      <div className="font-sans text-[10px] uppercase tracking-wider text-[#7A6453] mt-0.5">
                        ${cartItem.unitPrice.toFixed(2)} each
                      </div>
                      
                      {/* Customization Details */}
                      <div className="flex flex-wrap gap-1 mt-1.5 font-sans">
                        {cartItem.customizations.temperature && (
                          <span className="text-[9px] uppercase tracking-wider bg-[#E6D5C3] text-[#4A3728] px-1.5 py-0.5 font-medium">
                            {cartItem.customizations.temperature}
                          </span>
                        )}
                        {cartItem.customizations.size && (
                          <span className="text-[9px] uppercase tracking-wider bg-[#E6D5C3] text-[#4A3728] px-1.5 py-0.5 font-medium">
                            {cartItem.customizations.size.name}
                          </span>
                        )}
                        {cartItem.customizations.milk && (
                          <span className="text-[9px] uppercase tracking-wider bg-[#E6D5C3] text-[#4A3728] px-1.5 py-0.5 font-medium">
                            {cartItem.customizations.milk.split(' ')[0]}
                          </span>
                        )}
                        {cartItem.customizations.breadChoice && (
                          <span className="text-[9px] uppercase tracking-wider bg-[#E6D5C3] text-[#4A3728] px-1.5 py-0.5 font-medium">
                            {cartItem.customizations.breadChoice.split(' ')[0]}
                          </span>
                        )}
                        {cartItem.customizations.syrups && cartItem.customizations.syrups.map(s => (
                          <span key={s} className="text-[9px] uppercase tracking-wider bg-[#FDF8F1] text-[#4A3728] px-1.5 py-0.5 border border-[#4A3728]/10 font-medium">
                            +{s.split(' ')[0]}
                          </span>
                        ))}
                        {cartItem.customizations.extras && cartItem.customizations.extras.map(e => (
                          <span key={e} className="text-[9px] uppercase tracking-wider bg-[#FDF8F1] text-[#4A3728] px-1.5 py-0.5 border border-[#4A3728]/10 font-medium">
                            +{e.split(' ')[0]}
                          </span>
                        ))}
                      </div>

                      {cartItem.customizations.notes && (
                        <p className="font-sans text-[10px] italic text-[#7A6453] mt-1 line-clamp-1">
                          "{cartItem.customizations.notes}"
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <div className="font-serif-heading font-bold text-sm text-[#4A3728]">
                        ${cartItem.totalPrice.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Delete Bar */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#4A3728]/10">
                    <button
                      onClick={() => onRemoveItem(cartItem.id)}
                      className="font-sans text-[10px] uppercase tracking-wider text-[#A85858] hover:text-red-700 flex items-center gap-1 font-medium transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>

                    <div className="flex items-center bg-[#FDF8F1] border border-[#4A3728]/20 p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(cartItem.id, -1)}
                        className="p-1 hover:bg-[#E6D5C3] text-[#4A3728]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center font-bold text-xs text-[#4A3728]">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(cartItem.id, 1)}
                        className="p-1 hover:bg-[#E6D5C3] text-[#4A3728]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code Box */}
            <div className="bg-[#F9F3EA] p-3.5 border border-[#4A3728]/15">
              {appliedPromo ? (
                <div className="flex items-center justify-between text-xs text-[#4A3728] font-semibold bg-[#E6D5C3] p-2.5 border border-[#4A3728]/20">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4A3728]" />
                    <span className="font-sans text-xs uppercase tracking-wider">Promo "{appliedPromo.code}" Applied</span>
                  </div>
                  <button
                    onClick={() => setAppliedPromo(null)}
                    className="font-sans text-[10px] uppercase tracking-widest text-[#7A6453] hover:text-[#4A3728] underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#7A6453] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Promo code (e.g. BEACHVIBES)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="w-full font-sans text-xs py-2 pl-8 pr-3 bg-[#FDF8F1] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans text-[10px] uppercase tracking-[0.2em] font-bold"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <div className="font-sans text-[10px] uppercase tracking-wider text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {promoError}
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* Coastal Barista Tip */}
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2 flex items-center justify-between">
                <span>Add Barista Tip</span>
                <span className="font-serif-heading text-sm text-[#4A3728] font-bold">${tipAmount.toFixed(2)}</span>
              </label>
              <div className="grid grid-cols-5 gap-1.5 font-sans">
                {[15, 18, 20, 25].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => {
                      setTipOption(pct);
                      setCustomTipValue('');
                    }}
                    className={`py-2 text-xs font-bold border transition-all ${
                      tipOption === pct
                        ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                        : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTipOption('custom')}
                  className={`py-2 text-xs font-bold border transition-all ${
                    tipOption === 'custom'
                      ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                      : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                  }`}
                >
                  Custom
                </button>
              </div>

              {tipOption === 'custom' && (
                <div className="mt-2 flex items-center gap-2 font-sans">
                  <span className="text-xs text-[#4A3728] font-bold">$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="Enter custom tip (e.g. 3.00)"
                    value={customTipValue}
                    onChange={(e) => setCustomTipValue(e.target.value)}
                    className="flex-1 text-xs py-1.5 px-3 bg-[#FDF8F1] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Bill Summary */}
            <div className="bg-[#F9F3EA] p-4 border border-[#4A3728]/15 space-y-2 font-sans text-xs text-[#7A6453]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#4A3728]">${subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-[#4A3728] font-semibold">
                  <span>Promo Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Tax (8.75%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Barista Tip</span>
                <span>${tipAmount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between font-serif-heading text-lg font-bold text-[#4A3728] pt-3 border-t border-[#4A3728]/15">
                <span>Total Amount</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>
        )}

        {/* Footer Checkout Button */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-[#FDF8F1] border-t border-[#4A3728]/15 shrink-0 space-y-2">
            <button
              id="proceed-checkout-btn"
              onClick={handleProceed}
              className="w-full py-4 px-6 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2">
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#D9C5B2]" />
              </div>
              <span className="text-[#D9C5B2] font-serif-heading text-lg font-bold">
                ${finalTotal.toFixed(2)}
              </span>
            </button>
            <p className="font-sans text-[10px] uppercase tracking-widest text-center text-[#7A6453]">
              Prepared fresh to order in ~6–10 minutes
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
