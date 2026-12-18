import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { Product } from '../models/productsModel';

const STORAGE_KEY = 'mini-store-products';

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Everyday Essential Tee',
    description: 'A soft, heavyweight cotton tee with a relaxed fit and thoughtful details. Made to be worn on repeat.',
    price: 32,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    rating: 4.8,
    badge: 'Bestseller'
  },
  {
    id: 2,
    title: 'Studio Wireless Headphones',
    description: 'Immersive sound, a comfortable fit, and all-day battery life for your favorite playlists and podcasts.',
    price: 129,
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    rating: 4.9,
    badge: 'Popular'
  },
  {
    id: 3,
    title: 'Minimal Ceramic Vessels',
    description: 'A collection of hand-finished stoneware pieces with a calm, sculptural silhouette for your home.',
    price: 48,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85',
    rating: 4.7
  },
  {
    id: 4,
    title: 'Daily Carry Backpack',
    description: 'A versatile, water-resistant daypack with a padded laptop sleeve and room for everything in between.',
    price: 86,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
    rating: 4.6,
    badge: 'New'
  },
  {
    id: 5,
    title: 'Classic Analog Watch',
    description: 'A timeless stainless steel watch with a clean dial, reliable movement, and an easy-to-wear profile.',
    price: 155,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    rating: 4.8
  },
  {
    id: 6,
    title: 'Everyday Running Shoe',
    description: 'Lightweight cushioning and a breathable knit upper make this an easy choice for miles or errands.',
    price: 94,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
    rating: 4.7
  },
  {
    id: 7,
    title: 'Instant Film Camera',
    description: 'Capture the little moments with a pocket-sized instant camera that turns memories into keepsakes.',
    price: 112,
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    rating: 4.5,
    badge: 'Staff pick'
  },
  {
    id: 8,
    title: 'Soft Knit Throw',
    description: 'An inviting, textured throw blanket that brings a little extra warmth and comfort to your space.',
    price: 68,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
    rating: 4.9
  }
];

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly productsState = signal<Product[]>(DEFAULT_PRODUCTS);
  readonly products = this.productsState.asReadonly();

  constructor() {
    afterNextRender(() => this.productsState.set(this.loadProducts()));
  }

  getProductById(id: number): Product | undefined {
    return this.productsState().find(product => product.id === id);
  }

  saveProduct(product: Omit<Product, 'id'> & { id?: number }): void {
    const current = this.productsState();
    const saved: Product = {
      ...product,
      id: product.id ?? Math.max(0, ...current.map(item => item.id)) + 1
    };
    const updated = product.id
      ? current.map(item => item.id === product.id ? saved : item)
      : [saved, ...current];
    this.productsState.set(updated);
    this.persist(updated);
  }

  deleteProduct(id: number): void {
    const updated = this.productsState().filter(product => product.id !== id);
    this.productsState.set(updated);
    this.persist(updated);
  }

  private loadProducts(): Product[] {
    if (!this.isBrowser) return DEFAULT_PRODUCTS;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_PRODUCTS;
    try {
      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.every(this.isProduct)) return parsed;
    } catch (error) {
      console.warn('Saved product data could not be read; using the starter catalog.', error);
    }
    return DEFAULT_PRODUCTS;
  }

  private persist(products: Product[]): void {
    if (this.isBrowser) localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }

  private isProduct(value: unknown): value is Product {
    if (typeof value !== 'object' || value === null) return false;
    const product = value as Record<string, unknown>;
    return typeof product['id'] === 'number'
      && typeof product['title'] === 'string'
      && typeof product['description'] === 'string'
      && typeof product['price'] === 'number'
      && typeof product['category'] === 'string'
      && typeof product['image'] === 'string'
      && typeof product['rating'] === 'number';
  }
}
