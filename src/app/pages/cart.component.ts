import { Component } from '@angular/core';
import { CartService } from '../services/cart.service';
import { Products } from '../interface/products';
import { CommonModule } from '@angular/common';

export interface CartItem {
  product: Products;
  quantity: number;
}

@Component({
  selector: 'app-cart',
  templateUrl: './cart.components.html',
  styleUrls: ['./cart.components.css'],
  imports: [CommonModule],
  template: `<app-productcart-list></app-productcart-list>,
    <app-list></app-list> <app-product-list></app-product-list>`,
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
  }

  updateQuantity(item: CartItem, event: any): void {
    const quantity = +event.target.value;
    if (quantity > 0) {
      this.cartService.updateQuantity(item.product.id, quantity);
    }
  }
}
