import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  Coffee, 
  PackageCheck, 
  Sparkles, 
  MapPin, 
  Phone, 
  QrCode, 
  FastForward,
  RotateCcw
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  onReorder: (order: Order) => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  order,
  isOpen,
  onClose,
  onUpdateOrderStatus,
  onReorder
}) => {
  if (!isOpen || !order) return null;

  // Local simulated seconds remaining
  const [secondsRemaining, setSecondsRemaining] = useState(
    order.status === 'ready' ? 0 : (order.estimatedMinutes || 8) * 60
  );

  useEffect(() => {
    if (order.status === 'ready' || order.status === 'completed') {
      setSecondsRemaining(0);
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          if (order.status === 'received') {
            onUpdateOrderStatus(order.id, 'brewing');
            return 300;
          } else if (order.status === 'brewing') {
            onUpdateOrderStatus(order.id, 'ready');
            return 0;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [order.id, order.status, onUpdateOrderStatus]);

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;

  // Advance status manually for user testing
  const handleAdvanceStatus = () => {
    if (order.status === 'received') {
      onUpdateOrderStatus(order.id, 'brewing');
    } else if (order.status === 'brewing') {
      onUpdateOrderStatus(order.id, 'ready');
    } else if (order.status === 'ready') {
      onUpdateOrderStatus(order.id, 'completed');
    }
  };

  const steps = [
    {
      key: 'received',
      title: 'Order Confirmed',
      desc: 'Ticket printed at beach espresso bar',
      icon: CheckCircle2,
      active: true,
      completed: order.status !== 'received'
    },
    {
      key: 'brewing',
      title: 'Grinding & Steaming',
      desc: 'Handcrafted by barista & kitchen team',
      icon: Coffee,
      active: order.status === 'brewing' || order.status === 'ready' || order.status === 'completed',
      completed: order.status === 'ready' || order.status === 'completed'
    },
    {
      key: 'ready',
      title: order.orderType === 'beach-delivery' ? 'Delivering to Beach' : 'Ready at Counter',
      desc: order.orderType === 'beach-delivery' ? 'Runner heading to your lifeguard tower' : 'Pick up at Driftwood Bar with Order #',
      icon: PackageCheck,
      active: order.status === 'ready' || order.status === 'completed',
      completed: order.status === 'completed'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#4A3728]/60 backdrop-blur-xs">
      <div 
        id="order-tracker-modal"
        className="relative w-full max-w-lg bg-[#FDF8F1] shadow-2xl border border-[#4A3728]/20 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
      >
        {/* Tracker Header */}
        <div className="p-5 sm:p-6 bg-[#4A3728] text-[#FDF8F1] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#4A3728]/80 text-[#D9C5B2] hover:text-white hover:bg-[#4A3728] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#D9C5B2] mb-1">
            <span className="w-2 h-2 rounded-full bg-[#D9C5B2] animate-ping"></span>
            <span>Live Order Status</span>
          </div>

          <div className="flex items-baseline justify-between mt-1">
            <div>
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#FDF8F1]">
                Order #{order.orderNumber}
              </h2>
              <p className="font-sans text-xs text-[#D9C5B2] mt-0.5">
                For {order.customerName} • {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {order.status !== 'ready' && order.status !== 'completed' && (
              <div className="text-right bg-[#3A2B1F] border border-[#D9C5B2]/20 px-3.5 py-2">
                <div className="font-sans text-[9px] uppercase tracking-widest text-[#D9C5B2] font-semibold">Est. Ready in</div>
                <div className="text-xl font-bold font-mono text-[#FDF8F1]">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Status Progress Bar */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-[#4A3728]">
          
          {/* Status Alert Banner */}
          {order.status === 'ready' ? (
            <div className="p-4 bg-[#E6D5C3] border border-[#4A3728]/20 flex items-center gap-3 text-[#4A3728]">
              <div className="w-10 h-10 bg-[#4A3728] text-[#FDF8F1] flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5 animate-bounce text-[#D9C5B2]" />
              </div>
              <div>
                <h4 className="font-serif-heading font-bold text-sm text-[#4A3728]">Your Order is Fresh & Ready</h4>
                <p className="font-sans text-xs text-[#7A6453]">
                  {order.orderType === 'beach-delivery'
                    ? `Runner is approaching ${order.locationDetails || 'your beach spot'}`
                    : 'Show your order number at the pickup counter'}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3.5 bg-[#F9F3EA] border border-[#4A3728]/15 flex items-center justify-between font-sans text-xs text-[#7A6453]">
              <span className="flex items-center gap-2">
                <Coffee className="w-4 h-4 text-[#4A3728] animate-spin" />
                Baristas are crafting your order now...
              </span>

              {/* Dev Simulation Fast Forward Button */}
              <button
                onClick={handleAdvanceStatus}
                title="Test state transition"
                className="px-2.5 py-1 bg-[#E6D5C3] hover:bg-[#D9C5B2] text-[#4A3728] text-[10px] uppercase tracking-wider font-bold flex items-center gap-1 transition-colors"
              >
                <FastForward className="w-3 h-3 text-[#4A3728]" />
                <span>Next Step</span>
              </button>
            </div>
          )}

          {/* Stepper Timeline */}
          <div className="space-y-4 relative pl-2">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.key} className="flex items-start gap-4 relative">
                  {/* Vertical connector line */}
                  {idx < steps.length - 1 && (
                    <div className={`absolute left-4 top-8 bottom-0 w-0.5 -ml-[1px] ${
                      step.completed ? 'bg-[#4A3728]' : 'bg-[#4A3728]/20'
                    }`} />
                  )}

                  {/* Node Circle */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 transition-all ${
                    step.completed
                      ? 'bg-[#4A3728] text-[#FDF8F1]'
                      : step.active
                      ? 'bg-[#4A3728] text-[#D9C5B2] ring-4 ring-[#E6D5C3]'
                      : 'bg-[#E6D5C3] text-[#7A6453]'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-serif-heading text-sm font-bold leading-tight ${
                      step.active ? 'text-[#4A3728]' : 'text-[#7A6453]'
                    }`}>
                      {step.title}
                    </h4>
                    <p className="font-sans text-xs text-[#7A6453] mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* QR Code & Pickup Verification Badge */}
          <div className="p-4 bg-[#F9F3EA] border border-[#4A3728]/15 flex items-center justify-between gap-4">
            <div>
              <div className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#7A6453] font-bold">
                Pickup Verification Code
              </div>
              <div className="font-serif-heading text-xl font-bold text-[#4A3728] mt-0.5">
                DWC-{order.orderNumber}
              </div>
              <div className="font-sans text-xs text-[#7A6453] mt-1 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#4A3728]" />
                <span>
                  {order.locationDetails ? order.locationDetails : 'Driftwood Coastal Bar, 104 Ocean Promenade'}
                </span>
              </div>
            </div>

            {/* Visual QR Code Badge */}
            <div className="w-16 h-16 bg-white border border-[#4A3728]/20 p-1.5 flex flex-col items-center justify-center shrink-0 shadow-2xs">
              <QrCode className="w-full h-full text-[#4A3728]" />
            </div>
          </div>

          {/* Ordered Items Summary */}
          <div>
            <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
              Items Ordered ({order.items.length})
            </label>
            <div className="space-y-2 bg-[#F9F3EA] p-3.5 border border-[#4A3728]/15 font-sans">
              {order.items.map((it) => (
                <div key={it.id} className="flex items-center justify-between text-xs text-[#4A3728]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#4A3728]">{it.quantity}x</span>
                    <span className="truncate max-w-[200px] font-medium">{it.menuItem.name}</span>
                  </div>
                  <span className="font-bold text-[#4A3728]">${it.totalPrice.toFixed(2)}</span>
                </div>
              ))}
              
              <div className="pt-2 border-t border-[#4A3728]/15 flex justify-between text-xs font-bold text-[#4A3728]">
                <span className="uppercase tracking-wider">Total Paid ({order.paymentMethod === 'apple-pay' ? 'Apple Pay' : order.paymentMethod === 'card' ? 'Card' : 'Counter'})</span>
                <span className="font-serif-heading text-sm font-bold text-[#4A3728]">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Actions Footer */}
        <div className="p-4 sm:p-5 bg-[#FDF8F1] border-t border-[#4A3728]/15 flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              onReorder(order);
              onClose();
            }}
            className="flex-1 py-3 px-4 bg-[#F9F3EA] hover:bg-[#E6D5C3] text-[#4A3728] font-sans text-xs uppercase tracking-[0.2em] font-bold border border-[#4A3728]/20 flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#4A3728]" />
            <span>Re-order Items</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold transition-colors text-center"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
