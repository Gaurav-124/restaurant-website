export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'mains' | 'desserts' | 'drinks' | 'pantry';
  image: string;
  tags: string[]; // e.g., 'Vegan', 'Gluten-Free', 'Chef Special', 'Spicy', 'Infused'
  rating: number;
  isPopular?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export type OrderStatus = 'placed' | 'preparing' | 'delivering' | 'delivered';

export interface OrderDetails {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  orderType: 'delivery' | 'pickup';
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address?: string;
    city?: string;
    zipCode?: string;
    notes?: string;
  };
  paymentInfo: {
    cardName: string;
    cardNumber: string; // masked / simulated
    expiry: string;
  };
  status: OrderStatus;
  statusLogs: { status: OrderStatus; timestamp: string }[];
  createdAt: string;
}

export interface ReservationDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequests?: string;
  status: 'confirmed' | 'pending';
}
