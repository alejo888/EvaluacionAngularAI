import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { CartItem } from '../../services/cart.service';
import { Order, OrderInfo, PaymentMethod, ShippingMethod } from '../../models/order.model';

export const CheckoutActions = createActionGroup({
  source: 'Checkout',
  events: {
    'Set Shipping Method': props<{ shippingMethod: ShippingMethod }>(),
    'Set Payment Method': props<{ paymentMethod: PaymentMethod }>(),
    'Submit Order': props<{ orderInfo: OrderInfo; items: CartItem[] }>(),
    'Submit Order Success': props<{ order: Order }>(),
    'Submit Order Failure': props<{ error: string }>(),
    'Reset Checkout': emptyProps()
  }
});
