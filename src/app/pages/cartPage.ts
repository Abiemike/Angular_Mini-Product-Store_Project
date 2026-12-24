import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from './cartServices';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  template: `
    <section class="cart-page">
      <a routerLink="/" class="back-link">← Keep browsing</a>
      <div class="cart-heading"><div><p class="eyebrow">YOUR GOOD FINDS</p><h1>Your bag@if (cart.itemCount()) {
      <span> ({{ cart.itemCount() }})</span>
    }</h1></div></div>
    @if (orderComplete()) {
      <div class="order-complete"><span>✳</span><div><strong>That was a lovely choice.</strong><p>Your demo order selected {{ completedPaymentMethod() }}. No payment was collected.</p></div><button (click)="orderComplete.set(false)" aria-label="Dismiss">×</button></div>
    }
    @if (cart.items().length) {
      <div class="cart-layout">
        <div class="cart-items">
          <div class="cart-table-head"><span>Item</span><span>Price</span><span>Quantity</span><span>Total</span></div>
          @for (item of cart.items(); track item) {
            <article class="cart-row">
              <div class="cart-product">
                <a [routerLink]="['/products', item.product.id]"><img [src]="item.product.image" [alt]="item.product.title" (error)="onImageError($event)"></a>
                <div><p>{{ item.product.category }}</p><a [routerLink]="['/products', item.product.id]">{{ item.product.title }}</a><button type="button" class="remove-link" (click)="cart.remove(item.product.id)">Remove</button></div>
              </div>
              <span class="mobile-label">Price</span><span class="cart-price">{{ item.product.price | currency:'USD' }}</span>
              <div class="quantity-control"><button type="button" (click)="cart.setQuantity(item.product.id, item.quantity - 1)" [attr.aria-label]="'Decrease ' + item.product.title + ' quantity'">−</button><span>{{ item.quantity }}</span><button type="button" (click)="cart.setQuantity(item.product.id, item.quantity + 1)" [attr.aria-label]="'Increase ' + item.product.title + ' quantity'">＋</button></div>
              <span class="mobile-label">Total</span><strong class="line-total">{{ (item.product.price * item.quantity) | currency:'USD' }}</strong>
            </article>
          }
        </div>
        <aside class="order-summary">
          <p class="eyebrow">THE DETAILS</p><h2>Order summary</h2>
          <div class="summary-line"><span>Subtotal</span><span>{{ cart.subtotal() | currency:'USD' }}</span></div>
          <div class="summary-line"><span>Shipping</span><span>{{ shipping() === 0 ? 'Complimentary' : (shipping() | currency:'USD') }}</span></div>
          @if (shipping() > 0) {
            <p class="shipping-note">You're {{ (75 - cart.subtotal()) | currency:'USD' }} away from complimentary shipping.</p>
          }
          <div class="summary-total"><strong>Total</strong><strong>{{ total() | currency:'USD' }}</strong></div>
          <fieldset class="payment-methods">
            <legend>Payment method</legend>
            <div class="payment-options">
              @for (method of paymentMethods; track method.id) {
                <label class="payment-option" [class.selected]="selectedPaymentMethod() === method.id">
                  <input type="radio" name="paymentMethod" [value]="method.id" [checked]="selectedPaymentMethod() === method.id" (change)="selectedPaymentMethod.set(method.id)">
                  <span><strong>{{ method.name }}</strong><small>{{ method.description }}</small></span>
                </label>
              }
            </div>
          </fieldset>
          <button type="button" class="checkout-button" (click)="checkout()">Place demo order <span>→</span></button>
          <p class="secure-note">Demo only: no payment details are collected or processed.</p>
          <a routerLink="/" class="continue-link">Continue finding good things</a>
        </aside>
      </div>
    } @else {
      <div class="empty-cart"><span class="empty-bag">⌑</span><h2>Your bag is taking a breather.</h2><p>It's a good time to find something you'll love.</p><a routerLink="/" class="button button-dark">Explore the collection</a></div>
    }
    </section>
    `,
  styles: [`
    .cart-page { width: min(1120px,calc(100% - 48px)); margin: auto; padding: 38px 0 90px; }
    .back-link { color: #788273; font-size: 12px; text-decoration: none; }.eyebrow { color: #788273; font-size: 10px; font-weight: 700; letter-spacing: .17em; }
    .cart-heading { margin: 30px 0 25px; }.cart-heading .eyebrow { margin-bottom: 10px; }.cart-heading h1 { margin: 0; color: #263a2e; font: 400 clamp(36px,5vw,47px) Georgia,serif; letter-spacing: -.05em; }.cart-heading h1 span { color: #92958b; font: 16px Arial,sans-serif; }
    .cart-layout { display: grid; grid-template-columns: minmax(0,1.7fr) minmax(260px,.8fr); gap: 48px; align-items: start; }.cart-table-head { display: grid; grid-template-columns: 1fr 95px 105px 75px; gap: 12px; padding: 12px 0; border-top: 1px solid #e8e8e1; border-bottom: 1px solid #e8e8e1; color: #8c9088; font-size: 9px; text-transform: uppercase; letter-spacing: .1em; }
    .cart-row { display: grid; grid-template-columns: 1fr 95px 105px 75px; align-items: center; gap: 12px; padding: 17px 0; border-bottom: 1px solid #eeeeea; color: #48554a; font-size: 12px; }
    .cart-product { display: flex; align-items: center; gap: 14px; min-width: 0; }.cart-product img { width: 76px; height: 88px; object-fit: cover; background: #f0efe9; }.cart-product p { margin: 0 0 6px; color: #94968e; text-transform: uppercase; letter-spacing: .1em; font-size: 9px; }.cart-product a { color: #334639; font: 15px Georgia,serif; text-decoration: none; }.remove-link { display: block; margin-top: 8px; border: 0; padding: 0; background: none; color: #a17367; text-decoration: underline; font: inherit; font-size: 10px; cursor: pointer; }
    .quantity-control { display: inline-flex; align-items: center; justify-content: space-between; width: 88px; border: 1px solid #e4e6df; }.quantity-control button { width: 26px; height: 29px; border: 0; color: #536553; background: transparent; cursor: pointer; }.quantity-control span { font-size: 11px; }.line-total { color: #344539; font-size: 11px; }.mobile-label { display: none; }
    .order-summary { padding: 23px; border: 1px solid #e9e9e2; background: #fbfbf8; }.order-summary .eyebrow { margin: 0 0 9px; }.order-summary h2 { margin: 0 0 22px; color: #293d31; font: 400 24px Georgia,serif; }.summary-line, .summary-total { display: flex; justify-content: space-between; gap: 10px; padding: 12px 0; color: #72796f; font-size: 11px; }.summary-total { margin-top: 6px; border-top: 1px solid #e1e3dc; color: #334538; font-size: 13px; }.shipping-note { color: #8a7960; font-size: 10px; line-height: 1.6; }
    .payment-methods { margin: 14px 0; padding: 0; border: 0; }.payment-methods legend { margin-bottom: 8px; color: #59665a; font-size: 11px; font-weight: 600; }.payment-options { display: grid; gap: 6px; }.payment-option { display: flex; align-items: flex-start; gap: 9px; padding: 8px 9px; border: 1px solid #e4e6df; background: #fff; cursor: pointer; }.payment-option.selected { border-color: #81947c; background: #f3f6f1; }.payment-option input { margin: 2px 0 0; accent-color: #253b30; }.payment-option span { display: grid; gap: 3px; }.payment-option strong { color: #3e4d40; font-size: 10px; font-weight: 600; }.payment-option small { color: #858b82; font-size: 9px; line-height: 1.4; }
    .checkout-button { display: flex; width: 100%; justify-content: space-between; padding: 15px; border: 0; background: #253b30; color: white; font: inherit; font-size: 11px; cursor: pointer; }.checkout-button:hover { background: #45634e; }.secure-note { color: #96988f; text-align: center; font-size: 9px; line-height: 1.5; }.continue-link { display: block; margin-top: 16px; color: #607560; text-align: center; font-size: 10px; }
    .empty-cart { padding: 85px 15px; text-align: center; }.empty-bag { display: grid; place-items: center; width: 55px; height: 55px; margin: auto; border-radius: 50%; background: #f0f2ec; color: #607a62; font-size: 30px; }.empty-cart h2 { margin: 18px 0 9px; color: #2d4033; font: 400 27px Georgia,serif; }.empty-cart p { color: #898c83; font-size: 12px; margin-bottom: 22px; }
    .button { display: inline-flex; padding: 13px 18px; text-decoration: none; font-size: 11px; }.button-dark { color: white; background: #253b30; }
    .order-complete { display: flex; gap: 15px; align-items: center; margin: 20px 0; padding: 16px; border: 1px solid #dfe8df; background: #f2f7f1; color: #35523b; }.order-complete>span { font-size: 22px; }.order-complete strong { font: 17px Georgia,serif; }.order-complete p { margin: 5px 0 0; font-size: 11px; }.order-complete button { margin-left: auto; border: 0; background: none; color: #55725a; font-size: 20px; cursor: pointer; }
    @media (max-width: 800px) { .cart-layout { grid-template-columns: 1fr; gap: 25px; }.order-summary { max-width: none; } }
    @media (max-width: 560px) { .cart-page { width: calc(100% - 32px); padding-top: 24px; }.cart-table-head { display: none; }.cart-row { grid-template-columns: 1fr auto; gap: 9px 12px; }.cart-product { grid-column: 1/-1; }.cart-product img { width: 66px; height: 76px; }.mobile-label { display: inline; color: #999c93; font-size: 10px; }.cart-price, .line-total { justify-self: end; }.quantity-control { grid-column: 1/-1; }.line-total { grid-column: 2; grid-row: 3; }.cart-row { position: relative; }.cart-row .mobile-label:nth-of-type(2) { grid-row: 3; } }
  `]
})
export class CartPage {
  readonly cart = inject(CartService);
  readonly shipping = computed(() => this.cart.subtotal() >= 75 || this.cart.subtotal() === 0 ? 0 : 6);
  readonly total = computed(() => this.cart.subtotal() + this.shipping());
  readonly orderComplete = signal(false);
  readonly paymentMethods = [
    { id: 'card', name: 'Credit or debit card', description: 'Visa, Mastercard, and other cards' },
    { id: 'paypal', name: 'PayPal', description: 'Pay with your PayPal account' },
    { id: 'apple-pay', name: 'Apple Pay', description: 'On supported Apple devices' },
    { id: 'google-pay', name: 'Google Pay', description: 'On supported devices and browsers' },
    { id: 'mobile-money', name: 'Mobile money', description: 'Use a supported mobile money service' },
    { id: 'bank-transfer', name: 'Bank transfer', description: 'Pay from your bank account' },
    { id: 'cash-on-delivery', name: 'Cash on delivery', description: 'Pay when your order arrives' }
  ];
  readonly selectedPaymentMethod = signal('card');
  readonly completedPaymentMethod = signal('');

  checkout(): void {
    if (!this.cart.items().length) return;
    this.completedPaymentMethod.set(
      this.paymentMethods.find(method => method.id === this.selectedPaymentMethod())?.name ?? 'the selected method'
    );
    this.cart.clear();
    this.orderComplete.set(true);
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.src = '/images/product-placeholder.svg';
  }
}
