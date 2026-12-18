import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/productsModel';
import { ProductService } from '../services/productService';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, FormsModule],
  template: `
    <section class="admin-page">
      <div class="admin-heading">
        <div><p class="eyebrow">STORE MANAGEMENT</p><h1>Your little market.</h1><p>Keep your collection considered and current.</p></div>
        <button type="button" class="button button-dark" (click)="startNew()">＋ Add a product</button>
      </div>
      <div class="demo-alert"><strong>Demo dashboard</strong><span>Changes are saved in this browser only. Connect a secure backend before using real customer or inventory data.</span></div>
      <div class="stat-grid">
        <article class="stat-card"><span>Active products</span><strong>{{ products().length }}</strong><small>In your collection</small></article>
        <article class="stat-card"><span>Categories</span><strong>{{ categoryCount() }}</strong><small>Thoughtfully organized</small></article>
        <article class="stat-card"><span>Average rating</span><strong>{{ averageRating() }}</strong><small>Across your collection</small></article>
      </div>
      <div class="admin-content">
        <section class="inventory">
          <div class="inventory-heading"><div><p class="eyebrow">YOUR COLLECTION</p><h2>Products</h2></div><span>{{ products().length }} items</span></div>
          @if (products().length) {
            <div class="inventory-list">
              @for (product of products(); track product) {
                <article class="inventory-row">
                  <img [src]="product.image" [alt]="product.title" (error)="onImageError($event)">
                  <div class="inventory-info"><span>{{ product.category }}</span><strong>{{ product.title }}</strong><small>★ {{ product.rating }}</small></div>
                  <strong class="inventory-price">{{ product.price | currency:'USD' }}</strong>
                  <div class="row-actions"><button type="button" (click)="edit(product)">Edit</button><button type="button" class="delete-action" (click)="remove(product)">Remove</button></div>
                </article>
              }
            </div>
          } @else {
            <p class="no-products">Your collection is empty. Add a product to get started.</p>
          }
        </section>
        <aside class="editor">
          <p class="eyebrow">{{ editingId === null ? 'NEW ARRIVAL' : 'UPDATE DETAILS' }}</p>
          <h2>{{ editingId === null ? 'Add a find' : 'Edit this find' }}</h2>
          <form #productForm="ngForm" (ngSubmit)="save()" class="editor-form">
            <label>Product name<input name="title" [(ngModel)]="form.title" required maxlength="80"></label>
            <label>Category<input name="category" [(ngModel)]="form.category" required maxlength="30" placeholder="e.g. Home"></label>
            <div class="field-pair">
              <label>Price (USD)<input name="price" type="number" [(ngModel)]="form.price" required min="0.01" step="0.01"></label>
              <label>Rating<input name="rating" type="number" [(ngModel)]="form.rating" required min="0" max="5" step="0.1"></label>
            </div>
            <label>Image URL<input name="image" type="url" [(ngModel)]="form.image" required placeholder="https://..."></label>
            <label>Description<textarea name="description" rows="4" [(ngModel)]="form.description" required maxlength="500"></textarea></label>
            <label>Badge <span class="optional">(optional)</span><input name="badge" [(ngModel)]="form.badge" maxlength="24" placeholder="Bestseller, New…"></label>
            @if (error()) {
              <p class="form-error">{{ error() }}</p>
            }
            <div class="form-actions"><button class="button button-dark" type="submit" [disabled]="!productForm.valid">{{ editingId === null ? 'Add product' : 'Save changes' }}</button>@if (editingId !== null) {
            <button class="cancel-button" type="button" (click)="startNew()">Cancel</button>
          }</div>
        </form>
      </aside>
    </div>
    </section>
    `,
  styles: [`
    .admin-page { width: min(1200px,calc(100% - 48px)); margin: auto; padding: 48px 0 90px; }
    .admin-heading { display: flex; justify-content: space-between; align-items: end; gap: 20px; }
    .eyebrow { color: #788273; font-size: 10px; font-weight: 700; letter-spacing: .18em; margin: 0 0 10px; }
    h1 { margin: 0; color: #25382d; font: 400 clamp(34px,5vw,47px) Georgia,serif; letter-spacing: -.05em; }
    .admin-heading p:not(.eyebrow) { color: #81847b; font-size: 12px; }
    .button { display: inline-flex; padding: 13px 17px; color: white; background: #253b30; border: 0; font: inherit; font-size: 11px; text-decoration: none; cursor: pointer; }.button:hover { background: #45634e; }.button:disabled { opacity: .45; cursor: not-allowed; }
    .demo-alert { display: flex; gap: 12px; align-items: center; padding: 14px 17px; margin: 25px 0; border: 1px solid #e8dfc9; background: #fbf8ef; color: #766646; font-size: 11px; }.demo-alert strong { flex: 0 0 auto; color: #665534; }
    .stat-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 15px; }
    .stat-card { display: flex; flex-direction: column; padding: 19px; border: 1px solid #e9e9e2; background: #fff; }.stat-card span { color: #7d827a; font-size: 11px; }.stat-card strong { margin: 8px 0 3px; color: #263d30; font: 400 28px Georgia,serif; }.stat-card small { color: #a0a198; font-size: 10px; }
    .admin-content { display: grid; grid-template-columns: minmax(0,1.5fr) minmax(280px,.8fr); gap: 25px; margin-top: 30px; align-items: start; }
    .inventory, .editor { border: 1px solid #e9e9e2; background: #fff; }.inventory { padding: 22px; }.inventory-heading { display: flex; align-items: end; justify-content: space-between; border-bottom: 1px solid #eeeeea; padding-bottom: 16px; }
    .inventory-heading .eyebrow { margin-bottom: 6px; }.inventory-heading h2, .editor h2 { margin: 0; color: #293d31; font: 400 26px Georgia,serif; }.inventory-heading>span { color: #999c93; font-size: 10px; }
    .inventory-row { display: grid; grid-template-columns: 58px minmax(100px,1fr) auto auto; align-items: center; gap: 13px; padding: 13px 0; border-bottom: 1px solid #f0f0eb; }
    .inventory-row img { width: 58px; height: 58px; object-fit: cover; background: #f0efe9; }.inventory-info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }.inventory-info>span { color: #92958b; font-size: 9px; text-transform: uppercase; letter-spacing: .1em; }.inventory-info strong { overflow: hidden; color: #354438; font: 14px Georgia,serif; text-overflow: ellipsis; white-space: nowrap; }.inventory-info small { color: #927a52; font-size: 9px; }
    .inventory-price { color: #39483d; font-size: 11px; }.row-actions { display: flex; gap: 8px; }.row-actions button { padding: 5px 0; border: 0; background: none; color: #59715d; font: inherit; font-size: 10px; cursor: pointer; }.row-actions .delete-action { color: #a1695d; }
    .editor { padding: 23px; }.editor .eyebrow { margin-bottom: 8px; }.editor-form { display: flex; flex-direction: column; gap: 13px; margin-top: 18px; }.editor-form label { display: flex; flex-direction: column; gap: 6px; color: #59645a; font-size: 10px; }
    .editor-form input, .editor-form textarea { width: 100%; padding: 10px; border: 1px solid #e5e6df; border-radius: 0; outline-color: #9baa94; color: #34443a; background: #fff; font: inherit; font-size: 11px; }.editor-form textarea { resize: vertical; }.field-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }.optional { color: #9b9c94; font-weight: 400; }.form-actions { display: flex; align-items: center; gap: 14px; }.cancel-button { border: 0; background: none; color: #728072; font: inherit; font-size: 11px; cursor: pointer; }.form-error { color: #a1463b; font-size: 11px; }.no-products { color: #888b83; font-size: 12px; padding: 24px 0; }
    @media (max-width: 850px) { .admin-content { grid-template-columns: 1fr; }.editor { order: -1; } }
    @media (max-width: 600px) { .admin-page { width: calc(100% - 32px); padding: 32px 0 60px; }.admin-heading { align-items: start; flex-direction: column; }.demo-alert { align-items: start; flex-direction: column; gap: 5px; }.stat-grid { gap: 8px; }.stat-card { padding: 13px; }.stat-card strong { font-size: 24px; }.stat-card span { font-size: 10px; }.inventory { padding: 15px; }.inventory-row { grid-template-columns: 48px 1fr auto; gap: 9px; }.inventory-row img { width: 48px; height: 48px; }.inventory-price { display: none; }.row-actions { grid-column: 2 / -1; justify-content: flex-end; }.inventory-info strong { font-size: 12px; } }
  `]
})
export class AdminPage {
  private readonly productService = inject(ProductService);
  readonly products = this.productService.products;
  readonly categoryCount = computed(() => new Set(this.products().map(product => product.category)).size);
  readonly averageRating = computed(() => this.products().length
    ? (this.products().reduce((sum, product) => sum + product.rating, 0) / this.products().length).toFixed(1)
    : '—');
  readonly error = signal('');
  editingId: number | null = null;
  form = this.emptyForm();

  startNew(): void {
    this.editingId = null;
    this.error.set('');
    this.form = this.emptyForm();
  }

  edit(product: Product): void {
    this.editingId = product.id;
    this.error.set('');
    this.form = {
      title: product.title,
      category: product.category,
      price: product.price,
      rating: product.rating,
      image: product.image,
      description: product.description,
      badge: product.badge ?? ''
    };
  }

  save(): void {
    const price = Number(this.form.price);
    const rating = Number(this.form.rating);
    if (!this.form.title.trim() || !this.form.category.trim() || !this.form.description.trim()
      || !this.form.image.trim() || !Number.isFinite(price) || price <= 0
      || !Number.isFinite(rating) || rating < 0 || rating > 5) {
      this.error.set('Add a name, category, image, description, a positive price, and a rating from 0 to 5.');
      return;
    }
    this.productService.saveProduct({
      ...(this.editingId === null ? {} : { id: this.editingId }),
      title: this.form.title.trim(),
      category: this.form.category.trim(),
      price,
      rating,
      image: this.form.image.trim(),
      description: this.form.description.trim(),
      ...(this.form.badge.trim() ? { badge: this.form.badge.trim() } : {})
    });
    this.startNew();
  }

  remove(product: Product): void {
    if (typeof window !== 'undefined' && window.confirm(`Remove "${product.title}" from the catalog?`)) {
      this.productService.deleteProduct(product.id);
      if (this.editingId === product.id) this.startNew();
    }
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.src = '/images/product-placeholder.svg';
  }

  private emptyForm(): {
    title: string; category: string; price: number | null; rating: number | null;
    image: string; description: string; badge: string;
  } {
    return { title: '', category: '', price: null, rating: 4.5, image: '', description: '', badge: '' };
  }
}
