import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from './cartServices';
import { Product } from '../models/productsModel';
import { ProductService } from '../services/productService';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  template: `
    @if (product(); as item) {
      <section class="page-container">
        <a routerLink="/" class="back-link">← Back to the collection</a>
        <div class="detail-layout">
          <div class="detail-image">
            <img [src]="item.image" [alt]="item.title" (error)="onImageError($event)">
            @if (item.badge) {
              <span class="detail-badge">{{ item.badge }}</span>
            }
          </div>
          <div class="detail-copy">
            <p class="eyebrow">{{ item.category }}</p>
            <h1>{{ item.title }}</h1>
            <p class="detail-rating">★ {{ item.rating }} <span>Thoughtfully rated by our community</span></p>
            <p class="detail-price">{{ item.price | currency:'USD' }}</p>
            <p class="detail-description">{{ item.description }}</p>
            <button class="button button-dark detail-add" type="button" (click)="addToCart(item)">
              {{ added() ? 'Added to your bag ✓' : 'Add to bag — ' + (item.price | currency:'USD') }}
            </button>
            <div class="detail-perks"><span>✳ Carefully selected</span><span>↺ Easy 30-day returns</span><span>♧ Free shipping over $75</span></div>
            <div class="detail-note"><strong>A little more thoughtful.</strong><p>We choose everyday pieces for their quality, usefulness, and the joy they bring to your routine.</p></div>
          </div>
        </div>
      </section>
    } @else {
      <section class="page-container missing-product"><span>✳</span><h1>We couldn't find that one.</h1><p>This product may have moved on to a new home.</p><a routerLink="/" class="button button-dark">Back to shopping</a></section>
    }
    `,
  styles: [`
    .page-container { width: min(1120px, calc(100% - 48px)); margin: auto; padding: 38px 0 90px; }
    .back-link { color: #788273; font-size: 12px; text-decoration: none; }.back-link:hover { color: #31523a; }
    .detail-layout { display: grid; grid-template-columns: 1.05fr .95fr; gap: clamp(35px,8vw,100px); align-items: center; margin-top: 28px; }
    .detail-image { position: relative; aspect-ratio: 1/1.05; background: #f0efe9; overflow: hidden; }.detail-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .detail-badge { position: absolute; top: 16px; left: 16px; padding: 7px 10px; background: #f7f5ed; color: #52664e; font-size: 10px; }
    .detail-copy { max-width: 430px; }.eyebrow { color: #788273; font-size: 10px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
    h1 { margin: 14px 0 12px; color: #263b2f; font: 400 clamp(36px,5vw,54px)/1.08 Georgia,serif; letter-spacing: -.05em; }
    .detail-rating { color: #8e7448; font-size: 12px; }.detail-rating span { margin-left: 8px; color: #95958d; font-size: 10px; }
    .detail-price { margin: 23px 0 16px; color: #2b3c31; font-size: 19px; font-weight: 600; }
    .detail-description { color: #70766e; font-size: 13px; line-height: 1.9; }
    .button { display: inline-flex; align-items: center; justify-content: center; padding: 14px 19px; text-decoration: none; font-size: 12px; border: 0; cursor: pointer; }
    .button-dark { color: white; background: #253b30; }.button-dark:hover { background: #45634e; }
    .detail-add { width: 100%; margin-top: 14px; }.detail-perks { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 10px; margin: 24px 0; color: #72796f; font-size: 10px; }
    .detail-note { border-top: 1px solid #e8e7e1; padding-top: 18px; color: #34493a; font: 15px Georgia,serif; }.detail-note p { color: #7a7c74; font: 12px/1.8 Arial,sans-serif; }
    .missing-product { text-align: center; padding-top: 90px; }.missing-product>span { color: #b99d70; font-size: 30px; }.missing-product h1 { font-size: 38px; }.missing-product p { color: #7a7d75; margin-bottom: 24px; }
    @media (max-width: 700px) { .page-container { width: calc(100% - 32px); padding-top: 24px; }.detail-layout { grid-template-columns: 1fr; gap: 28px; margin-top: 20px; }.detail-image { max-height: 440px; }.detail-copy { max-width: none; }.detail-perks { grid-template-columns: 1fr 1fr; } }
  `]
})
export class ProductDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly products = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly product = computed(() => {
    const id = Number(this.params().get('id'));
    return Number.isInteger(id) ? this.products.getProductById(id) : undefined;
  });
  readonly added = signal(false);

  addToCart(product: Product): void {
    this.cart.add(product);
    this.added.set(true);
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.src = '/images/product-placeholder.svg';
  }
}
