import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { CartService } from '../pages/cartServices';
import { Product } from '../models/productsModel';
import { AuthService } from './authServices';
import { ProductService } from './productService';

const testProduct: Product = {
  id: 100,
  title: 'Test item',
  description: 'A test product.',
  price: 12.5,
  category: 'Test',
  image: '/images/product-placeholder.svg',
  rating: 4.5
};

describe('store services', () => {
  beforeEach(() => {
    localStorage.removeItem('mini-store-products');
    localStorage.removeItem('mini-store-cart');
    localStorage.removeItem('mini-store-users');
    localStorage.removeItem('mini-store-session');
    TestBed.configureTestingModule({});
  });

  it('keeps cart quantities, totals, and removal in sync', () => {
    const cart = TestBed.inject(CartService);

    cart.add(testProduct);
    cart.add(testProduct);
    expect(cart.itemCount()).toBe(2);
    expect(cart.subtotal()).toBe(25);

    cart.setQuantity(testProduct.id, 0);
    expect(cart.items()).toEqual([]);
    expect(cart.subtotal()).toBe(0);
  });

  it('supports product edits and deletion in the catalog', () => {
    const products = TestBed.inject(ProductService);
    const { id: _id, ...newProduct } = testProduct;
    products.saveProduct(newProduct);
    const createdProduct = products.products().find(product => product.title === testProduct.title);

    expect(createdProduct?.title).toBe('Test item');
    if (createdProduct) {
      products.deleteProduct(createdProduct.id);
      expect(products.getProductById(createdProduct.id)).toBeUndefined();
    }
  });

  it('supports the documented demo admin account and local customer registration', () => {
    const auth = TestBed.inject(AuthService);

    expect(auth.login('admin@store.demo', 'wrong-password')).toBe(false);
    expect(auth.login('admin@store.demo', 'admin123')).toBe(true);
    expect(auth.isAdmin()).toBe(true);
    auth.logout();
    expect(auth.register('Taylor', 'taylor@example.test', 'passphrase')).toBe(true);
    expect(auth.user()?.role).toBe('customer');
    expect(auth.isAdmin()).toBe(false);
  });
});
