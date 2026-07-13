import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, delay, map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import { CartService } from '../../services/cart.service';
import { Order } from '../../models/order.model';
import { CheckoutActions } from './checkout.actions';
import { SHIPPING_COSTS } from './checkout.state';
import { selectPaymentMethod, selectShippingMethod } from './checkout.selectors';

@Injectable()
export class CheckoutEffects {
  private readonly actions$ = inject(Actions);
  private readonly store = inject(Store);
  private readonly cartService = inject(CartService);

  submitOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CheckoutActions.submitOrder),
      withLatestFrom(
        this.store.select(selectShippingMethod),
        this.store.select(selectPaymentMethod)
      ),
      switchMap(([{ orderInfo, items }, shippingMethod, paymentMethod]) => {
        // Programación funcional: subtotal calculado con .reduce()
        const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        const shippingCost = SHIPPING_COSTS[shippingMethod];
        const total = subtotal + shippingCost;

        const order: Order = {
          id: crypto.randomUUID(),
          orderInfo,
          items,
          shippingMethod,
          paymentMethod,
          subtotal,
          shippingCost,
          total,
          createdAt: new Date().toISOString()
        };

        // Simula la latencia de generar la orden en un backend
        return of(order).pipe(
          delay(1200),
          map((generatedOrder) => CheckoutActions.submitOrderSuccess({ order: generatedOrder })),
          catchError(() => of(CheckoutActions.submitOrderFailure({ error: 'No se pudo generar la orden. Intenta nuevamente.' })))
        );
      })
    )
  );

  clearCartOnSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CheckoutActions.submitOrderSuccess),
        tap(() => this.cartService.clearCart())
      ),
    { dispatch: false }
  );
}
