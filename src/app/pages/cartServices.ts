import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CartItem, Product } from '../models/productsModel';

const STORAGE_KEY = 'mini-store-cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly itemsState = signal<CartItem[]>([]);
  readonly items = this.itemsState.asReadonly();
  readonly itemCount = computed(() => this.itemsState().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() => this.itemsState().reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  ));

  constructor() {
    afterNextRender(() => this.itemsState.set(this.loadItems()));
  }

  add(product: Product): void {
    const items = this.itemsState();
    const existing = items.find(item => item.product.id === product.id);
    this.update(existing
      ? items.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { product, quantity: 1 }]);
  }

  setQuantity(productId: number, quantity: number): void {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }
    this.update(this.itemsState().map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  }

  remove(productId: number): void {
    this.update(this.itemsState().filter(item => item.product.id !== productId));
  }

  clear(): void {
    this.update([]);
  }

  private loadItems(): CartItem[] {
    if (!this.isBrowser) return [];
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    try {
      const items: unknown = JSON.parse(saved);
      if (Array.isArray(items) && items.every(this.isCartItem)) return items;
    } catch (error) {
      console.warn('Saved cart could not be read; starting with an empty cart.', error);
    }
    return [];
  }

  private isCartItem(value: unknown): value is CartItem {
    if (typeof value !== 'object' || value === null) return false;
    const item = value as Record<string, unknown>;
    return typeof item['quantity'] === 'number' && item['quantity'] > 0
      && typeof item['product'] === 'object' && item['product'] !== null;
  }

  private update(items: CartItem[]): void {
    this.itemsState.set(items);
    if (this.isBrowser) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
}
