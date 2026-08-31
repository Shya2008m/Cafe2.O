import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  Smartphone, 
  Store, 
  Clock, 
  MapPin, 
  Phone, 
  User, 
  Mail, 
  CheckCircle2, 
  Waves,
  Shield
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Order, OrderType } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orderType: OrderType;
  promoCode?: string;
  discount: number;
  tip: number;
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  orderType,
  promoCode,
  discount,
  tip,
  onOrderPlaced
}) => {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupTimeOption, setPickupTimeOption] = useState<'asap' | '15min' | '30min' | 'custom'>('asap');
  const [scheduledTime, setScheduledTime] = useState('11:30 AM');
  const [locationDetails, setLocationDetails] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  
  // Payment
  const [paymentMethod, setPaymentMethod] = useState<'apple-pay' | 'card' | 'counter'>('apple-pay');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Subtotal & Totals
  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);
  const tax = Math.max(0, (subtotal - discount) * 0.0875);
  const total = Math.max(0, subtotal - discount + tax + tip);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!customerName.trim()) errs.name = 'Please provide your name';
    if (!customerPhone.trim() || customerPhone.length < 7) {
      errs.phone = 'Please provide a valid contact phone for order status';
    }
    if (orderType === 'beach-delivery' && !locationDetails.trim()) {
      errs.location = 'Please tell us your Lifeguard Tower # or beach spot';
    }
    if (orderType === 'dine-in' && !locationDetails.trim()) {
      errs.location = 'Please provide your Table number';
    }
    if (paymentMethod === 'card') {
      if (!cardNumber.trim() || cardNumber.replace(/\s/g, '').length < 12) {
        errs.card = 'Please enter a valid card number';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Trigger festive coastal confetti!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#1D7A85', '#38A3A5', '#D98A2C', '#F3ECE2', '#2E1E14']
        });
      } catch (err) {
        // ignore if not supported
      }

      const orderNumber = Math.floor(1000 + Math.random() * 9000).toString();
      const newOrder: Order = {
        id: `order-${Date.now()}-${orderNumber}`,
        orderNumber,
        createdAt: Date.now(),
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim() || undefined,
        orderType,
        locationDetails: locationDetails.trim() || undefined,
        pickupTimeOption,
        scheduledTime: pickupTimeOption === 'custom' ? scheduledTime : undefined,
        items,
        subtotal,
        discount,
        appliedPromoCode: promoCode || undefined,
        tax,
        tip,
        total,
        status: 'received',
        estimatedMinutes: pickupTimeOption === '15min' ? 15 : pickupTimeOption === '30min' ? 30 : 8,
        specialInstructions: specialInstructions.trim() || undefined,
        paymentMethod
      };

      setIsSubmitting(false);
      onOrderPlaced(newOrder);
      onClose();
    }, 600);
  };

  const getLocationLabel = () => {
    switch (orderType) {
      case 'beach-delivery':
        return 'Lifeguard Tower # or Beach Spot';
      case 'dine-in':
        return 'Table Number (e.g. Deck Table #14)';
      case 'curbside':
        return 'Vehicle Make / Model & Color';
      default:
        return 'Special Pickup Notes (Optional)';
    }
  };

  const getLocationPlaceholder = () => {
    switch (orderType) {
      case 'beach-delivery':
        return 'e.g. Tower 3 by the volleyball courts, teal beach umbrella';
      case 'dine-in':
        return 'e.g. Ocean View Patio Table 8';
      case 'curbside':
        return 'e.g. White Jeep Wrangler parked in 15-min loading spot';
      default:
        return 'e.g. Please hold in thermo bag';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#4A3728]/60 backdrop-blur-xs">
      <div 
        id="checkout-modal-panel"
        className="relative w-full max-w-xl bg-[#FDF8F1] shadow-2xl border border-[#4A3728]/20 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-[#FDF8F1] border-b border-[#4A3728]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#4A3728] text-[#FDF8F1] flex items-center justify-center border border-[#D9C5B2]/30">
              <Waves className="w-4 h-4 text-[#D9C5B2]" />
            </div>
            <div>
              <h2 className="font-serif-heading text-xl font-bold uppercase tracking-wider text-[#4A3728]">
                Complete Order
              </h2>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#7A6453]">
                {orderType === 'beach-delivery' && 'Direct Beach Delivery'}
                {orderType === 'takeaway' && 'Bar Counter Pickup'}
                {orderType === 'dine-in' && 'Patio Deck Table Service'}
                {orderType === 'curbside' && 'Drive-Up Curbside'}
              </p>
            </div>
          </div>

          <button
            id="close-checkout-modal-btn"
            onClick={onClose}
            className="p-2 text-[#4A3728] hover:bg-[#F9F3EA] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handlePlaceOrder} className="p-5 sm:p-6 overflow-y-auto space-y-6 text-[#4A3728]">
          
          {/* Order Contact Details */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-3 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#4A3728]" />
              1. Customer Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3728] mb-1">
                  Your Full Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Chen"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                  />
                </div>
                {errors.name && <p className="text-[10px] uppercase tracking-wider text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3728] mb-1">
                  Mobile Phone (for SMS updates) *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="(555) 000-0000"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                  />
                </div>
                {errors.phone && <p className="text-[10px] uppercase tracking-wider text-red-600 mt-1">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3728] mb-1">
                  Email (for digital receipt)
                </label>
                <input
                  type="email"
                  placeholder="maya.chen@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Pickup Timing */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#4A3728]" />
              2. Preparation Timing
            </h3>
            <div className="grid grid-cols-3 gap-2 font-sans">
              <button
                type="button"
                onClick={() => setPickupTimeOption('asap')}
                className={`py-2.5 px-3 text-center border text-xs uppercase tracking-wider font-semibold transition-all ${
                  pickupTimeOption === 'asap'
                    ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                    : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                }`}
              >
                <div>ASAP (~6–10m)</div>
                <div className="text-[9px] opacity-80 mt-0.5">Freshly brewed</div>
              </button>

              <button
                type="button"
                onClick={() => setPickupTimeOption('15min')}
                className={`py-2.5 px-3 text-center border text-xs uppercase tracking-wider font-semibold transition-all ${
                  pickupTimeOption === '15min'
                    ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                    : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                }`}
              >
                <div>In 15 Minutes</div>
                <div className="text-[9px] opacity-80 mt-0.5">On my way</div>
              </button>

              <button
                type="button"
                onClick={() => setPickupTimeOption('30min')}
                className={`py-2.5 px-3 text-center border text-xs uppercase tracking-wider font-semibold transition-all ${
                  pickupTimeOption === '30min'
                    ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                    : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                }`}
              >
                <div>In 30 Minutes</div>
                <div className="text-[9px] opacity-80 mt-0.5">Scheduled drop</div>
              </button>
            </div>
          </div>

          {/* Location details */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#4A3728]" />
              3. {getLocationLabel()}
            </h3>
            <input
              type="text"
              placeholder={getLocationPlaceholder()}
              value={locationDetails}
              onChange={(e) => setLocationDetails(e.target.value)}
              className="w-full font-sans text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none"
            />
            {errors.location && <p className="font-sans text-[10px] uppercase tracking-wider text-red-600 mt-1">{errors.location}</p>}
          </div>

          {/* Payment Selection */}
          <div>
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-3 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#4A3728]" />
              4. Payment Method
            </h3>
            <div className="grid grid-cols-3 gap-2 mb-3 font-sans">
              <button
                type="button"
                onClick={() => setPaymentMethod('apple-pay')}
                className={`py-3 px-2 text-center border text-xs uppercase tracking-wider font-semibold flex flex-col items-center justify-center gap-1 transition-all ${
                  paymentMethod === 'apple-pay'
                    ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                    : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                }`}
              >
                <Smartphone className="w-4 h-4 text-[#D9C5B2]" />
                <span>Apple / Digital</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-2 text-center border text-xs uppercase tracking-wider font-semibold flex flex-col items-center justify-center gap-1 transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                    : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                }`}
              >
                <CreditCard className="w-4 h-4 text-[#D9C5B2]" />
                <span>Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('counter')}
                className={`py-3 px-2 text-center border text-xs uppercase tracking-wider font-semibold flex flex-col items-center justify-center gap-1 transition-all ${
                  paymentMethod === 'counter'
                    ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                    : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                }`}
              >
                <Store className="w-4 h-4 text-[#D9C5B2]" />
                <span>Pay at Counter</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="p-3.5 bg-[#F9F3EA] border border-[#4A3728]/20 space-y-2.5 font-sans">
                <div>
                  <input
                    type="text"
                    placeholder="Card Number (4242 •••• •••• 4242)"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    maxLength={19}
                    className="w-full text-xs p-2.5 bg-[#FDF8F1] border border-[#4A3728]/20 focus:outline-none"
                  />
                  {errors.card && <p className="text-[10px] uppercase tracking-wider text-red-600 mt-1">{errors.card}</p>}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    value={cardExp}
                    onChange={(e) => setCardExp(e.target.value)}
                    maxLength={5}
                    className="w-full text-xs p-2.5 bg-[#FDF8F1] border border-[#4A3728]/20 focus:outline-none"
                  />
                  <input
                    type="password"
                    placeholder="CVC"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    maxLength={4}
                    className="w-full text-xs p-2.5 bg-[#FDF8F1] border border-[#4A3728]/20 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'apple-pay' && (
              <div className="p-3 bg-[#E6D5C3] border border-[#4A3728]/20 font-sans text-xs text-[#4A3728] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#4A3728]" />
                <span>Ready for instant 1-touch authentication upon placing order.</span>
              </div>
            )}

            {paymentMethod === 'counter' && (
              <div className="p-3 bg-[#E6D5C3] border border-[#4A3728]/20 font-sans text-xs text-[#4A3728] flex items-center gap-2">
                <Store className="w-4 h-4 shrink-0 text-[#4A3728]" />
                <span>You can pay with cash, card, or gift card when picking up at the counter.</span>
              </div>
            )}
          </div>

          {/* Quick Summary Breakdown */}
          <div className="bg-[#F9F3EA] p-3.5 border border-[#4A3728]/15 font-sans text-xs text-[#7A6453] flex items-center justify-between">
            <div>
              <span className="font-semibold uppercase tracking-wider text-[#4A3728]">{items.length} items</span>
              {promoCode && <span className="text-[#4A3728] ml-2 font-bold">• Promo ({promoCode})</span>}
            </div>
            <div className="text-right">
              <span className="font-serif-heading font-bold text-base text-[#4A3728]">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Place Order CTA Button */}
          <button
            id="confirm-place-order-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 bg-[#4A3728] hover:opacity-90 disabled:opacity-50 text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-between transition-all"
          >
            <span>{isSubmitting ? 'Submitting Order...' : 'Place Order'}</span>
            <span className="text-[#D9C5B2] font-serif-heading text-lg font-bold">
              ${total.toFixed(2)}
            </span>
          </button>
        </form>

      </div>
    </div>
  );
};
