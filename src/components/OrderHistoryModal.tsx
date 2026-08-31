import React from 'react';
import { X, History, ShoppingBag, RotateCcw, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onReorder: (order: Order) => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  orders,
  onSelectOrder,
  onReorder
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#4A3728]/60 backdrop-blur-xs">
      <div 
        id="order-history-modal"
        className="relative w-full max-w-lg bg-[#FDF8F1] shadow-2xl border border-[#4A3728]/20 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#FDF8F1] border-b border-[#4A3728]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#4A3728] text-[#FDF8F1] flex items-center justify-center border border-[#D9C5B2]/30">
              <History className="w-4 h-4 text-[#D9C5B2]" />
            </div>
            <div>
              <h2 className="font-serif-heading text-xl font-bold uppercase tracking-wider text-[#4A3728]">
                Order History
              </h2>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#7A6453]">
                {orders.length} orders saved
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#4A3728] hover:bg-[#F9F3EA] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 font-sans text-[#4A3728]">
          {orders.length === 0 ? (
            <div className="py-12 text-center text-[#7A6453]">
              <div className="w-16 h-16 rounded-full bg-[#F9F3EA] border border-[#4A3728]/15 flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-6 h-6 text-[#7A6453]" />
              </div>
              <h3 className="font-serif-heading font-bold text-base text-[#4A3728]">No previous orders yet</h3>
              <p className="font-sans text-xs text-[#7A6453] mt-1 max-w-xs mx-auto">
                Once you place an order, it will appear here for easy tracking and 1-click reorders.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-4 bg-[#F9F3EA] border border-[#4A3728]/15 hover:border-[#4A3728]/40 transition-all space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif-heading font-bold text-sm text-[#4A3728]">
                        Order #{order.orderNumber}
                      </span>
                      <span className={`text-[9px] px-2 py-0.5 font-bold uppercase tracking-wider ${
                        order.status === 'ready'
                          ? 'bg-[#E6D5C3] text-[#4A3728]'
                          : order.status === 'brewing'
                          ? 'bg-[#D9C5B2] text-[#4A3728]'
                          : 'bg-[#E6D5C3] text-[#7A6453]'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="text-[10px] text-[#7A6453] mt-0.5 flex items-center gap-1.5 uppercase tracking-wider">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-serif-heading font-bold text-base text-[#4A3728]">${order.total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Items preview */}
                <div className="text-xs text-[#7A6453] line-clamp-1 border-t border-[#4A3728]/10 pt-2">
                  {order.items.map(i => `${i.quantity}x ${i.menuItem.name}`).join(' • ')}
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between pt-1 gap-2">
                  <button
                    onClick={() => {
                      onSelectOrder(order);
                      onClose();
                    }}
                    className="text-xs text-[#4A3728] font-bold uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    <span>View Live Status</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      onReorder(order);
                      onClose();
                    }}
                    className="py-1.5 px-3 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3 text-[#D9C5B2]" />
                    <span>Re-order</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FDF8F1] border-t border-[#4A3728]/15 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-[#F9F3EA] hover:bg-[#E6D5C3] text-[#4A3728] font-sans font-bold text-xs uppercase tracking-[0.2em] transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
