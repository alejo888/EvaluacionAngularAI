import { Order, PaymentMethod, ShippingMethod } from '../../models/order.model';

export interface CheckoutState {
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  status: 'idle' | 'submitting' | 'success' | 'error';
  order: Order | null;
  error: string | null;
}

export const initialCheckoutState: CheckoutState = {
  shippingMethod: 'free',
  paymentMethod: 'delivery',
  status: 'idle',
  order: null,
  error: null
};

export const SHIPPING_COSTS: Record<ShippingMethod, number> = {
  free: 0,
  fixed: 5.0
};
