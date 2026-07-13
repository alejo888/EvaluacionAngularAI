import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { CartService } from '../../services/cart.service';
import { PaymentMethod, ShippingMethod } from '../../models/order.model';
import { CheckoutActions } from '../../store/checkout/checkout.actions';
import {
  selectCheckoutOrder,
  selectCheckoutStatus,
  selectPaymentMethod,
  selectShippingCost,
  selectShippingMethod
} from '../../store/checkout/checkout.selectors';

@Component({
  selector: 'app-checkout-page',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.page.html'
})
export class CheckoutPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  protected readonly cartService = inject(CartService);

  protected readonly countries = ['Perú', 'Colombia', 'México', 'Argentina', 'Chile'];
  protected readonly states = ['Lima', 'Arequipa', 'Cusco', 'La Libertad', 'Piura'];
  protected readonly cities = ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Piura'];

  protected readonly shippingLabels: Record<ShippingMethod, string> = {
    free: 'Envío Gratis',
    fixed: 'Tarifa Fija'
  };

  protected readonly paymentLabels: Record<PaymentMethod, string> = {
    delivery: 'Delivery',
    yape: 'Yape',
    transfer: 'Transferencia de Banco'
  };

  protected readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    city: [this.cities[0], [Validators.required]],
    postalCode: ['', [Validators.required, Validators.minLength(3)]],
    country: [this.countries[0], [Validators.required]],
    state: [this.states[0], [Validators.required]]
  });

  protected readonly shippingMethod = toSignal(this.store.select(selectShippingMethod), { initialValue: 'free' as ShippingMethod });
  protected readonly shippingCost = toSignal(this.store.select(selectShippingCost), { initialValue: 0 });
  protected readonly paymentMethod = toSignal(this.store.select(selectPaymentMethod), { initialValue: 'delivery' as PaymentMethod });
  protected readonly status = toSignal(this.store.select(selectCheckoutStatus), { initialValue: 'idle' as const });
  protected readonly order = toSignal(this.store.select(selectCheckoutOrder), { initialValue: null });

  // Paso intermedio: revisar el pedido antes de generar la orden
  protected readonly reviewMode = signal(false);

  constructor() {
    // Si no hay productos y todavía no se generó una orden exitosa, no hay nada que pagar
    effect(() => {
      if (this.cartService.cartItems().length === 0 && this.status() === 'idle') {
        this.router.navigate(['/']);
      }
    });
  }

  protected setShippingMethod(shippingMethod: ShippingMethod) {
    this.store.dispatch(CheckoutActions.setShippingMethod({ shippingMethod }));
  }

  protected setPaymentMethod(paymentMethod: PaymentMethod) {
    this.store.dispatch(CheckoutActions.setPaymentMethod({ paymentMethod }));
  }

  protected onReviewOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.reviewMode.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected onEditOrder() {
    this.reviewMode.set(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected onConfirmPayment() {
    this.store.dispatch(
      CheckoutActions.submitOrder({
        orderInfo: this.form.getRawValue(),
        items: this.cartService.cartItems()
      })
    );
  }

  protected onCloseSuccessModal() {
    this.reviewMode.set(false);
    this.store.dispatch(CheckoutActions.resetCheckout());
    this.router.navigate(['/']);
  }
}
