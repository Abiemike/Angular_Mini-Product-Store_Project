import { HttpErrorResponse } from '@angular/common/http';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { throwError } from 'rxjs';
import { CheckoutApiService } from '../services/checkoutApiService';
import { CartPage } from './cartPage';
import { CartService } from './cartServices';

describe('CartPage', () => {
  let createSession: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    localStorage.removeItem('mini-store-cart');
    createSession = vi.fn().mockReturnValue(
      throwError(() => new HttpErrorResponse({
        status: 503,
        error: { detail: 'Stripe checkout is not configured.' }
      }))
    );
    await TestBed.configureTestingModule({
      imports: [CartPage],
      providers: [
        provideRouter([]),
        {
          provide: CheckoutApiService,
          useValue: { createSession, getPaymentStatus: vi.fn() }
        }
      ]
    }).compileComponents();
  });

  it('starts provider checkout without collecting payment details in the storefront', async () => {
    const fixture = TestBed.createComponent(CartPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const cart = TestBed.inject(CartService);
    cart.add({
      id: 100,
      title: 'Test item',
      description: 'A test product.',
      price: 12.5,
      category: 'Test',
      image: '/images/product-placeholder.svg',
      rating: 4.5
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('input[name="cardNumber"]')).toBeNull();
    fixture.nativeElement.querySelector('.checkout-button').click();
    fixture.detectChanges();

    expect(createSession).toHaveBeenCalledWith([{ productId: 100, quantity: 1 }]);
    expect(fixture.nativeElement.textContent).toContain('Stripe checkout is not configured.');
    expect(cart.items()).toHaveLength(1);
  });
});
