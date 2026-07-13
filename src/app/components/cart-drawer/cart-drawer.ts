import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [FormsModule],
  templateUrl: './cart-drawer.html',
  styleUrl: '../../app.css'
})
export class CartDrawerComponent {
  protected readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  protected couponInput = signal<string>('');
  protected couponError = signal<string | null>(null);

  protected onApplyCoupon() {
    const code = this.couponInput().trim().toUpperCase();
    if (!code) return;

    const success = this.cartService.applyCoupon(code);
    if (success) {
      this.couponInput.set('');
      this.couponError.set(null);
    } else {
      this.couponError.set('Código de cupón inválido. Intenta con MASCOTA10, DOGDAY o ENVIOFREE.');
      setTimeout(() => this.couponError.set(null), 4000);
    }
  }

  protected onCheckout() {
    if (this.cartService.cartItems().length === 0) return;

    this.cartService.closeCart();
    this.router.navigate(['/checkout']);
  }
}
