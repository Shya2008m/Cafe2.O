import React, { useState } from 'react';
import { X, Plus, Minus, Check, Sparkles, Coffee } from 'lucide-react';
import { MenuItem, SelectedCustomizations, CartItem } from '../types';

interface ItemCustomizeModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const ItemCustomizeModal: React.FC<ItemCustomizeModalProps> = ({
  item,
  isOpen,
  onClose,
  onAddToCart
}) => {
  if (!isOpen || !item) return null;

  // Initial State Setup
  const [selectedSize, setSelectedSize] = useState(
    item.availableSizes && item.availableSizes.length > 0 ? item.availableSizes[0] : undefined
  );
  const [selectedMilk, setSelectedMilk] = useState<string | undefined>(
    item.availableMilks && item.availableMilks.length > 0 ? item.availableMilks[0] : undefined
  );
  const [selectedTemp, setSelectedTemp] = useState<'Iced' | 'Hot' | 'Warm' | undefined>(
    item.availableTemperatures && item.availableTemperatures.length > 0 ? item.availableTemperatures[0] : undefined
  );
  const [selectedSweetness, setSelectedSweetness] = useState<string | undefined>(
    item.availableSweetness && item.availableSweetness.length > 0 ? item.availableSweetness[0] : undefined
  );
  const [selectedSyrups, setSelectedSyrups] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [selectedBread, setSelectedBread] = useState<string | undefined>(
    item.availableBreadChoices && item.availableBreadChoices.length > 0 ? item.availableBreadChoices[0] : undefined
  );
  const [specialNotes, setSpecialNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Calculate Unit Price
  let unitPrice = item.price;
  if (selectedSize) {
    unitPrice += selectedSize.priceDelta;
  }
  if (selectedMilk && selectedMilk.includes('Macadamia')) {
    unitPrice += 0.50;
  }
  if (selectedBread && selectedBread.includes('Gluten-Free')) {
    unitPrice += 1.50;
  }
  // Syrups
  if (item.availableSyrups) {
    selectedSyrups.forEach(syrupName => {
      const found = item.availableSyrups?.find(s => s.name === syrupName);
      if (found) unitPrice += found.priceDelta;
    });
  }
  // Extras
  if (item.availableExtras) {
    selectedExtras.forEach(extraName => {
      const found = item.availableExtras?.find(e => e.name === extraName);
      if (found) unitPrice += found.priceDelta;
    });
  }

  const totalPrice = unitPrice * quantity;

  const toggleSyrup = (name: string) => {
    setSelectedSyrups(prev => 
      prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]
    );
  };

  const toggleExtra = (name: string) => {
    setSelectedExtras(prev => 
      prev.includes(name) ? prev.filter(e => e !== name) : [...prev, name]
    );
  };

  const handleAdd = () => {
    const customizations: SelectedCustomizations = {
      size: selectedSize,
      milk: selectedMilk,
      temperature: selectedTemp,
      sweetness: selectedSweetness,
      syrups: selectedSyrups.length > 0 ? selectedSyrups : undefined,
      extras: selectedExtras.length > 0 ? selectedExtras : undefined,
      breadChoice: selectedBread,
      notes: specialNotes.trim() ? specialNotes.trim() : undefined
    };

    const cartItem: CartItem = {
      id: `${item.id}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      menuItem: item,
      customizations,
      unitPrice,
      quantity,
      totalPrice
    };

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-[#4A3728]/60 backdrop-blur-xs">
      <div 
        id="item-customization-modal"
        className="relative w-full max-w-lg bg-[#FDF8F1] shadow-2xl border border-[#4A3728]/20 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header with Image */}
        <div className="relative h-44 sm:h-52 bg-[#4A3728] overflow-hidden shrink-0">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover opacity-85"
          />
          <button
            id="close-customize-modal-btn"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 rounded-full bg-[#4A3728]/80 text-[#FDF8F1] hover:bg-[#4A3728] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#4A3728] to-transparent text-[#FDF8F1]">
            <h3 className="font-serif-heading text-xl sm:text-2xl font-bold leading-tight text-[#FDF8F1]">
              {item.name}
            </h3>
            <p className="font-sans text-xs text-[#D9C5B2] line-clamp-1 mt-0.5">
              Base ${item.price.toFixed(2)} • {item.description}
            </p>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-[#4A3728]">

          {/* Temperature Selector */}
          {item.availableTemperatures && item.availableTemperatures.length > 1 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
                Temperature Style
              </label>
              <div className="grid grid-cols-2 gap-2.5 font-sans">
                {item.availableTemperatures.map((temp) => (
                  <button
                    key={temp}
                    type="button"
                    onClick={() => setSelectedTemp(temp)}
                    className={`py-2.5 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${
                      selectedTemp === temp
                        ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                        : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                    }`}
                  >
                    <span>{temp === 'Iced' ? 'Iced' : 'Steamed Hot'}</span>
                    {selectedTemp === temp && <Check className="w-3.5 h-3.5 text-[#D9C5B2]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {item.availableSizes && item.availableSizes.length > 0 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
                Choose Size
              </label>
              <div className="grid grid-cols-3 gap-2 font-sans">
                {item.availableSizes.map((size) => {
                  const isSelected = selectedSize?.name === size.name;
                  return (
                    <button
                      key={size.name}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`p-3 text-center border transition-all ${
                        isSelected
                          ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                          : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                      }`}
                    >
                      <div className="font-bold text-xs uppercase tracking-wider">{size.name}</div>
                      <div className="text-[10px] opacity-80 mt-0.5">{size.ounces}</div>
                      {size.priceDelta > 0 && (
                        <div className={`text-[10px] font-bold mt-1 ${isSelected ? 'text-[#D9C5B2]' : 'text-[#4A3728]'}`}>
                          +${size.priceDelta.toFixed(2)}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Milk Options */}
          {item.availableMilks && item.availableMilks.length > 0 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
                Choice of Milk
              </label>
              <div className="space-y-1.5 font-sans">
                {item.availableMilks.map((milk) => {
                  const isSelected = selectedMilk === milk;
                  return (
                    <button
                      key={milk}
                      type="button"
                      onClick={() => setSelectedMilk(milk)}
                      className={`w-full py-2.5 px-3.5 text-xs uppercase tracking-wider font-semibold flex items-center justify-between border transition-all ${
                        isSelected
                          ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                          : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                      }`}
                    >
                      <span>{milk}</span>
                      <div className="flex items-center gap-2">
                        {milk.includes('Macadamia') && (
                          <span className={`text-[10px] ${isSelected ? 'text-[#D9C5B2]' : 'text-[#7A6453]'}`}>+$0.50</span>
                        )}
                        {isSelected ? (
                          <div className="w-4 h-4 rounded-full bg-[#D9C5B2] text-[#4A3728] flex items-center justify-center">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-[#4A3728]/30" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bread Choice for Foods */}
          {item.availableBreadChoices && item.availableBreadChoices.length > 0 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
                Bread Selection
              </label>
              <div className="space-y-1.5 font-sans">
                {item.availableBreadChoices.map((bread) => {
                  const isSelected = selectedBread === bread;
                  return (
                    <button
                      key={bread}
                      type="button"
                      onClick={() => setSelectedBread(bread)}
                      className={`w-full py-2.5 px-3.5 text-xs uppercase tracking-wider font-semibold flex items-center justify-between border transition-all ${
                        isSelected
                          ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                          : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                      }`}
                    >
                      <span>{bread}</span>
                      {isSelected ? (
                        <div className="w-4 h-4 rounded-full bg-[#D9C5B2] text-[#4A3728] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-[#4A3728]/30" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sweetness Level */}
          {item.availableSweetness && item.availableSweetness.length > 0 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
                Sweetness Level
              </label>
              <div className="grid grid-cols-2 gap-2 font-sans">
                {item.availableSweetness.map((sweet) => (
                  <button
                    key={sweet}
                    type="button"
                    onClick={() => setSelectedSweetness(sweet)}
                    className={`py-2 px-3 text-xs uppercase tracking-wider font-semibold border transition-all text-left flex items-center justify-between ${
                      selectedSweetness === sweet
                        ? 'bg-[#4A3728] text-[#FDF8F1] border-[#4A3728]'
                        : 'bg-[#F9F3EA] text-[#4A3728] border-[#4A3728]/15 hover:bg-[#E6D5C3]'
                    }`}
                  >
                    <span>{sweet}</span>
                    {selectedSweetness === sweet && <Check className="w-3 h-3 text-[#D9C5B2]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Coastal Syrups */}
          {item.availableSyrups && item.availableSyrups.length > 0 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5">
                Infused Artisanal Syrups (Optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-sans">
                {item.availableSyrups.map((syrup) => {
                  const isChecked = selectedSyrups.includes(syrup.name);
                  return (
                    <button
                      key={syrup.name}
                      type="button"
                      onClick={() => toggleSyrup(syrup.name)}
                      className={`p-2.5 text-left text-xs border transition-all flex items-center justify-between ${
                        isChecked
                          ? 'bg-[#E6D5C3] border-[#4A3728] text-[#4A3728] font-bold'
                          : 'bg-[#F9F3EA] border-[#4A3728]/15 text-[#4A3728] hover:bg-[#E6D5C3]'
                      }`}
                    >
                      <div className="truncate pr-1 uppercase tracking-wider text-[11px]">{syrup.name}</div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] text-[#7A6453]">
                          +${syrup.priceDelta.toFixed(2)}
                        </span>
                        <div className={`w-3.5 h-3.5 flex items-center justify-center ${
                          isChecked ? 'bg-[#4A3728] text-[#FDF8F1]' : 'border border-[#4A3728]/30'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add-ons & Extras */}
          {item.availableExtras && item.availableExtras.length > 0 && (
            <div>
              <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#4A3728]" />
                Add-ons & Enhancements
              </label>
              <div className="space-y-1.5 font-sans">
                {item.availableExtras.map((extra) => {
                  const isChecked = selectedExtras.includes(extra.name);
                  return (
                    <button
                      key={extra.name}
                      type="button"
                      onClick={() => toggleExtra(extra.name)}
                      className={`w-full py-2.5 px-3.5 text-xs uppercase tracking-wider flex items-center justify-between border transition-all ${
                        isChecked
                          ? 'bg-[#E6D5C3] border-[#4A3728] text-[#4A3728] font-bold'
                          : 'bg-[#F9F3EA] border-[#4A3728]/15 text-[#4A3728] hover:bg-[#E6D5C3]'
                      }`}
                    >
                      <span>{extra.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-[#4A3728]">
                          +${extra.priceDelta.toFixed(2)}
                        </span>
                        <div className={`w-4 h-4 flex items-center justify-center ${
                          isChecked ? 'bg-[#4A3728] text-[#FDF8F1]' : 'border border-[#4A3728]/30'
                        }`}>
                          {isChecked && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Barista Instructions */}
          <div>
            <label className="block font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-[#7A6453] mb-1.5">
              Special Instructions / Dietary Notes
            </label>
            <textarea
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="e.g., Extra ice, splash of cinnamon, dressing on the side..."
              rows={2}
              className="w-full font-sans text-xs p-3 bg-[#F9F3EA] border border-[#4A3728]/20 text-[#4A3728] focus:outline-none placeholder:text-[#7A6453]/60"
            />
          </div>

        </div>

        {/* Bottom Sticky Action Footer */}
        <div className="p-4 sm:p-5 bg-[#FDF8F1] border-t border-[#4A3728]/15 flex items-center justify-between gap-4 shrink-0">
          {/* Quantity Controls */}
          <div className="flex items-center bg-[#F9F3EA] border border-[#4A3728]/20 p-1">
            <button
              type="button"
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="p-2 hover:bg-[#E6D5C3] disabled:opacity-30 text-[#4A3728]"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-bold text-sm text-[#4A3728]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(q => q + 1)}
              className="p-2 hover:bg-[#E6D5C3] text-[#4A3728]"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Order Button */}
          <button
            id="confirm-add-to-bag-btn"
            type="button"
            onClick={handleAdd}
            className="flex-1 py-3.5 px-6 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-between transition-all"
          >
            <span>Add to Order</span>
            <span className="text-[#D9C5B2] font-serif-heading text-base font-bold">${totalPrice.toFixed(2)}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
