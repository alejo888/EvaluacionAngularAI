import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CheckoutState, SHIPPING_COSTS } from './checkout.state';

export const selectCheckoutState = createFeatureSelector<CheckoutState>('checkout');

export const selectShippingMethod = createSelector(
  selectCheckoutState,
  (state) => state.shippingMethod
);

export const selectShippingCost = createSelector(
  selectShippingMethod,
  (shippingMethod) => SHIPPING_COSTS[shippingMethod]
);

export const selectPaymentMethod = createSelector(
  selectCheckoutState,
  (state) => state.paymentMethod
);

export const selectCheckoutStatus = createSelector(
  selectCheckoutState,
  (state) => state.status
);

export const selectCheckoutOrder = createSelector(
  selectCheckoutState,
  (state) => state.order
);

export const selectCheckoutError = createSelector(
  selectCheckoutState,
  (state) => state.error
);
