import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { CouponsComponent } from '../../components/coupons/coupons';
import { ProductCatalogComponent } from '../../components/product-catalog/product-catalog';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, CouponsComponent, ProductCatalogComponent],
  templateUrl: './home.html'
})
export class HomeComponent {}
