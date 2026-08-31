export type CategoryId = 
  | 'all'
  | 'coastal-signatures'
  | 'espresso-coffee'
  | 'cold-brew-iced'
  | 'matcha-tea'
  | 'artisan-bakery'
  | 'beach-brunch'
  | 'smoothies-refreshers';

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  tagline: string;
}

export interface CustomOption {
  name: string;
  priceDelta?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  image: string;
  tags: string[]; // e.g. 'Popular', 'Vegan', 'Gluten-Free', 'Organic', 'Barista Choice', 'Cold', 'Hot'
  calories?: number;
  prepTime?: string;
  isPopular?: boolean;
  isSpecial?: boolean;
  allowCustomization: boolean;
  type: 'drink' | 'food';
  availableMilks?: string[];
  availableSizes?: { name: string; ounces: string; priceDelta: number }[];
  availableSyrups?: { name: string; priceDelta: number }[];
  availableSweetness?: string[];
  availableTemperatures?: ('Iced' | 'Hot' | 'Warm')[];
  availableExtras?: { name: string; priceDelta: number }[];
  availableBreadChoices?: string[];
}

export interface SelectedCustomizations {
  size?: { name: string; ounces: string; priceDelta: number };
  milk?: string;
  temperature?: 'Iced' | 'Hot' | 'Warm';
  sweetness?: string;
  syrups?: string[];
  extras?: string[];
  breadChoice?: string;
  notes?: string;
}

export interface CartItem {
  id: string; // unique item uuid in cart
  menuItem: MenuItem;
  customizations: SelectedCustomizations;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export type OrderType = 'takeaway' | 'dine-in' | 'beach-delivery' | 'curbside';

export type OrderStatus = 'received' | 'brewing' | 'ready' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  orderType: OrderType;
  locationDetails?: string; // Table number, Lifeguard tower #, Car description
  pickupTimeOption: 'asap' | '15min' | '30min' | 'custom';
  scheduledTime?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  appliedPromoCode?: string;
  tax: number;
  tip: number;
  total: number;
  status: OrderStatus;
  estimatedMinutes: number;
  specialInstructions?: string;
  paymentMethod: 'card' | 'apple-pay' | 'counter';
}
