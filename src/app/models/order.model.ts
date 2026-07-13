import { CartItem } from '../services/cart.service';

export type ShippingMethod = 'free' | 'fixed';
export type PaymentMethod = 'delivery' | 'yape' | 'transfer';

export interface OrderInfo {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  state: string;
}

export interface Order {
  id: string;
  orderInfo: OrderInfo;
  items: CartItem[];
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingCost: number;
  total: number;
  createdAt: string;
}
