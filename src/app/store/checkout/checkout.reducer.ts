import { createReducer, on } from '@ngrx/store';
import { CheckoutActions } from './checkout.actions';
import { initialCheckoutState } from './checkout.state';

export const checkoutReducer = createReducer(
  initialCheckoutState,

  on(CheckoutActions.setShippingMethod, (state, { shippingMethod }) => ({
    ...state,
    shippingMethod
  })),

  on(CheckoutActions.setPaymentMethod, (state, { paymentMethod }) => ({
    ...state,
    paymentMethod
  })),

  on(CheckoutActions.submitOrder, (state) => ({
    ...state,
    status: 'submitting' as const,
    error: null
  })),

  on(CheckoutActions.submitOrderSuccess, (state, { order }) => ({
    ...state,
    status: 'success' as const,
    order
  })),

  on(CheckoutActions.submitOrderFailure, (state, { error }) => ({
    ...state,
    status: 'error' as const,
    error
  })),

  on(CheckoutActions.resetCheckout, () => initialCheckoutState)
);
