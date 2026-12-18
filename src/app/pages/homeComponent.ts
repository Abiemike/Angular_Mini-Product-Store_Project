import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from './cartServices';
import { Product } from '../models/productsModel';
import { ProductService } from '../services/productService';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, FormsModule, RouterLink],
  template: `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">THE GOOD FINDS EDIT</p>
        <h1>Little things.<br><em>Better days.</em></h1>
        <p class="hero-text">Thoughtful essentials for the everyday — picked for their quality, made to be kept.</p>
        <a class="button button-dark" href="#catalog">Explore the collection <span aria-hidden="true">→</span></a>
        <div class="hero-note"><span class="note-star">✳</span> Curated with care, delivered with love</div>
      </div>
      <div class="hero-art" role="img" aria-label="A thoughtfully curated collection of home and lifestyle products">
        <div class="art-sun"></div><div class="art-leaf leaf-one"></div><div class="art-leaf leaf-two"></div>
        <div class="art-bottle"></div><div class="art-vase"></div><div class="art-book"></div>
        <span class="art-caption">a slower kind of shopping</span>
      </div>
    </section>

    <section class="catalog section-wrap" id="catalog">
      <div class="section-heading">
        <div><p class="eyebrow">THE MINI MARKET EDIT</p><h2>Find your new favorite</h2></div>
        <span class="product-count">{{ filteredProducts().length }} thoughtful finds</span>
      </div>

      <div class="catalog-controls">
        <label class="search-box">
          <span class="search-icon" aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search the collection" [ngModel]="searchTerm()" (ngModelChange)="searchTerm.set($event)" aria-label="Search products">
        </label>
        <div class="filter-row">
          <label class="select-label">
            <span class="sr-only">Category</span>
            <select [ngModel]="category()" (ngModelChange)="category.set($event)" aria-label="Filter by category">
              <option value="All">All categories</option>
              @for (item of categories(); track item) {
                <option [value]="item">{{ item }}</option>
              }
            </select>
          </label>
          <label class="select-label">
            <span class="sr-only">Sort products</span>
            <select [ngModel]="sortOrder()" (ngModelChange)="sortOrder.set($event)" aria-label="Sort products">
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>
      </div>

      @if (filteredProducts().length) {
        <div class="product-grid">
          @for (product of filteredProducts(); track product) {
            <article class="product-card">
              <a class="product-image-wrap" [routerLink]="['/products', product.id]" [attr.aria-label]="'View ' + product.title">
                <img [src]="product.image" [alt]="product.title" loading="lazy" (error)="onImageError($event)">
                @if (product.badge) {
                  <span class="product-badge">{{ product.badge }}</span>
                }
                <span class="quick-view">View details <span aria-hidden="true">↗</span></span>
              </a>
              <div class="product-info">
                <div class="product-meta"><span>{{ product.category }}</span><span class="rating">★ {{ product.rating }}</span></div>
                <h3><a [routerLink]="['/products', product.id]">{{ product.title }}</a></h3>
                <div class="product-bottom">
                  <span class="product-price">{{ product.price | currency:'USD' }}</span>
                  <button type="button" class="add-button" (click)="addToCart(product)" [attr.aria-label]="'Add ' + product.title + ' to bag'">
                    {{ addedProduct() === product.id ? 'Added ✓' : 'Add to bag +' }}
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      } @else {
        <div class="empty-state"><span>⌕</span><h3>No finds just yet</h3><p>Try a different search or category.</p><button class="text-button" (click)="clearFilters()">Clear filters</button></div>
      }
    </section>

    <section id="about" class="promise">
      <span class="promise-icon">✳</span><p class="eyebrow">A LITTLE LESS, A LITTLE BETTER</p>
      <h2>Good things earn their place.</h2>
      <p>We believe the best finds are the ones you reach for every day. Every item in our collection is chosen with care, so you can shop less and love what you bring home.</p>
    </section>
    `,
  styles: [`
    .hero { display: grid; grid-template-columns: 1fr 1fr; min-height: 510px; background: #f3f2eb; overflow: hidden; }
    .hero-copy { align-self: center; padding: 66px max(34px, calc((100vw - 1200px) / 2)); padding-right: 50px; }
    .eyebrow { color: #788273; font-size: 10px; font-weight: 700; letter-spacing: .19em; }
    h1 { margin: 20px 0 16px; font: 400 clamp(50px, 6vw, 78px)/.98 Georgia, serif; letter-spacing: -.06em; color: #23382d; }
    h1 em { color: #78907a; font-weight: 400; }
    .hero-text { max-width: 380px; color: #73756d; font-size: 14px; line-height: 1.8; margin: 0 0 27px; }
    .button { display: inline-flex; gap: 25px; align-items: center; padding: 14px 19px; text-decoration: none; font-size: 12px; }
    .button-dark { color: white; background: #253b30; }
    .button-dark:hover { background: #45634e; }
    .hero-note { display: flex; gap: 9px; align-items: center; margin-top: 37px; color: #81847b; font-size: 11px; }
    .note-star { color: #b3945f; font-size: 18px; }
    .hero-art { min-height: 510px; position: relative; overflow: hidden; background: linear-gradient(145deg,#dbe4d9,#b6c4b1 78%); }
    .art-sun { position: absolute; width: 290px; height: 290px; border-radius: 50%; background: #e9d8b8; top: 65px; left: 50%; transform: translateX(-50%); opacity: .8; }
    .art-bottle { position: absolute; width: 112px; height: 228px; background: linear-gradient(90deg,#d6b698,#f3e7d7 48%,#c9a989); border-radius: 28px 28px 19px 19px; bottom: 86px; left: 25%; box-shadow: 16px 21px 30px #364d3533; }
    .art-bottle:before { content: ''; position: absolute; width: 44px; height: 37px; background: #bc9c78; top: -30px; left: 34px; border-radius: 5px 5px 0 0; }
    .art-vase { position: absolute; width: 128px; height: 175px; right: 22%; bottom: 76px; background: linear-gradient(100deg,#667c66,#96a68e 60%,#556c5b); border-radius: 38% 38% 28% 28% / 28% 28% 19% 19%; box-shadow: 18px 22px 30px #364d3533; }
    .art-vase:before { content: ''; position: absolute; width: 47px; height: 46px; top: -30px; left: 40px; background: #71866f; border-radius: 10px 10px 0 0; }
    .art-book { position: absolute; left: 18%; bottom: 58px; width: 73%; height: 22px; background: #eee5d6; transform: rotate(-2deg); box-shadow: 0 14px 20px #35473524; }
    .art-leaf { position: absolute; width: 110px; height: 41px; border-radius: 100% 0 100% 0; border: 2px solid #718a72; transform: rotate(-36deg); opacity: .8; }
    .leaf-one { top: 74px; left: 22%; }.leaf-two { top: 105px; left: 31%; transform: rotate(30deg) scale(.8); }
    .art-caption { position: absolute; bottom: 24px; right: 28px; color: #f7f5eb; font: italic 15px Georgia, serif; }
    .section-wrap { width: min(1200px, calc(100% - 48px)); margin: 0 auto; padding: 83px 0 94px; }
    .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 27px; }
    .section-heading .eyebrow { margin: 0 0 10px; }.section-heading h2 { margin: 0; color: #24372d; font: 400 35px/1.2 Georgia, serif; letter-spacing: -.04em; }
    .product-count { color: #92938c; font-size: 12px; padding-bottom: 5px; }
    .catalog-controls { display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 14px 0 22px; border-top: 1px solid #e8e7e1; }
    .search-box { display: flex; align-items: center; gap: 9px; width: min(320px, 100%); padding: 10px 0; border-bottom: 1px solid #dcded7; color: #8d968b; }
    .search-icon { font-size: 24px; line-height: 15px; transform: rotate(-25deg); }
    .search-box input { width: 100%; border: 0; outline: 0; color: #39473d; background: transparent; font: inherit; font-size: 12px; }
    .filter-row { display: flex; gap: 12px; }
    .select-label select { min-width: 138px; border: 1px solid #e4e3dc; background: white; padding: 10px 28px 10px 12px; color: #59645a; font: inherit; font-size: 11px; }
    .product-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 18px; }
    .product-card { min-width: 0; }
    .product-image-wrap { position: relative; display: block; overflow: hidden; aspect-ratio: 4/4.7; background: #f0efe9; }
    .product-image-wrap img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .45s ease; }
    .product-image-wrap:hover img { transform: scale(1.045); }
    .product-badge { position: absolute; top: 12px; left: 12px; padding: 6px 9px; background: #f7f5ed; color: #52664e; font-size: 9px; letter-spacing: .04em; }
    .quick-view { position: absolute; right: 10px; bottom: 10px; padding: 8px 10px; background: #fff; color: #344a3a; opacity: 0; transform: translateY(4px); transition: .2s ease; font-size: 10px; }
    .product-image-wrap:hover .quick-view, .product-image-wrap:focus-visible .quick-view { opacity: 1; transform: none; }
    .product-info { padding: 13px 1px 0; }
    .product-meta { display: flex; justify-content: space-between; color: #898e85; text-transform: uppercase; letter-spacing: .1em; font-size: 9px; }
    .rating { color: #8e7448; letter-spacing: .03em; text-transform: none; }
    .product-info h3 { margin: 8px 0 12px; font: 400 16px/1.35 Georgia, serif; }
    .product-info h3 a { color: #29392e; text-decoration: none; }
    .product-bottom { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .product-price { color: #303e33; font-size: 13px; font-weight: 600; }
    .add-button { border: 0; background: transparent; padding: 7px 0 7px 8px; color: #506d54; font: inherit; font-size: 10px; cursor: pointer; }
    .add-button:hover { color: #1c3c2a; }
    .empty-state { text-align: center; padding: 70px 20px; color: #858980; }.empty-state>span { font-size: 36px; }
    .empty-state h3 { margin: 10px 0; color: #38493d; font: 400 25px Georgia, serif; }.empty-state p { font-size: 13px; }
    .text-button { border: 0; padding: 8px; color: #42644c; background: none; text-decoration: underline; cursor: pointer; }
    .promise { padding: 76px 24px 86px; text-align: center; background: #f3f2eb; }
    .promise-icon { color: #b99d70; font-size: 24px; }.promise .eyebrow { margin: 13px 0; }
    .promise h2 { margin: 0 0 15px; color: #24382d; font: 400 clamp(28px,4vw,39px) Georgia, serif; letter-spacing: -.04em; }
    .promise>p:last-child { max-width: 540px; margin: auto; color: #777b72; font-size: 13px; line-height: 1.9; }
    @media (max-width: 900px) { .product-grid { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 22px 15px; } .hero-copy { padding-left: 32px; } .hero-art { min-height: 440px; } .hero { min-height: 440px; } }
    @media (max-width: 620px) { .hero { grid-template-columns: 1fr; } .hero-copy { padding: 52px 25px 38px; } .hero-art { min-height: 330px; } .art-sun { width: 220px; height: 220px; top: 24px; } .art-bottle { height: 170px; bottom: 44px; width: 90px; }.art-vase { height: 135px; bottom: 40px; width: 105px; }.art-vase:before { left: 30px; } .art-bottle:before { left: 23px; } .art-book { bottom: 25px; }
      .section-wrap { width: calc(100% - 32px); padding: 56px 0; }.section-heading h2 { font-size: 28px; }.product-count { font-size: 10px; text-align: right; }
      .catalog-controls { align-items: stretch; flex-direction: column; }.search-box { width: auto; }.filter-row { display: grid; grid-template-columns: 1fr 1fr; }.select-label select { min-width: 0; width: 100%; }
      .product-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 23px 12px; }.product-info h3 { font-size: 14px; }.product-bottom { align-items: start; flex-direction: column; gap: 2px; }.add-button { padding: 5px 0; }
    }
  `]
})
export class HomeComponent {
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);
  readonly searchTerm = signal('');
  readonly category = signal('All');
  readonly sortOrder = signal('featured');
  readonly addedProduct = signal<number | null>(null);
  readonly categories = computed(() => [...new Set(this.productService.products().map(product => product.category))].sort());
  readonly filteredProducts = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const selectedCategory = this.category();
    const items = this.productService.products().filter(product =>
      (selectedCategory === 'All' || product.category === selectedCategory)
      && (!query || `${product.title} ${product.category} ${product.description}`.toLowerCase().includes(query))
    );
    switch (this.sortOrder()) {
      case 'price-low': return [...items].sort((a, b) => a.price - b.price);
      case 'price-high': return [...items].sort((a, b) => b.price - a.price);
      case 'rating': return [...items].sort((a, b) => b.rating - a.rating);
      default: return items;
    }
  });

  addToCart(product: Product): void {
    this.cart.add(product);
    this.addedProduct.set(product.id);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.category.set('All');
    this.sortOrder.set('featured');
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.src = '/images/product-placeholder.svg';
  }
}
