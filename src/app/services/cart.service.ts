import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Product } from '../models/product.model';
interface CartItem {
  product: Product;
  quantity: number;
}
@Injectable({
  providedIn: 'root',
})
export class CartService {
  getTotal(): number {
    throw new Error('Method not implemented.');
  }
  removeFromCart(id: number) {
    throw new Error('Method not implemented.');
  }
  updateQuantity(id: number, quantity: number) {
    throw new Error('Method not implemented.');
  }
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();
  static CartItem: any;

  addToCart(product: Product, quantity: number = 1): void {
    const existingItem = this.cartItems.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cartItems.push({ product, quantity });
    }

    this.cartSubject.next([...this.cartItems]);
  }

  getCartItems(): CartItem[] {
    return [...this.cartItems];
  }

  getTotalPrice(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartSubject.next([]);
  }
}
