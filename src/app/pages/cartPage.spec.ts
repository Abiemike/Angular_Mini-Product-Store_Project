import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartPage } from './cartPage';
import { CartService } from './cartServices';

describe('CartPage', () => {
  beforeEach(async () => {
    localStorage.removeItem('mini-store-cart');
    await TestBed.configureTestingModule({
      imports: [CartPage],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('lets the customer select a payment option for a demo order', async () => {
    const fixture = TestBed.createComponent(CartPage);
    fixture.detectChanges();
    await fixture.whenStable();

    TestBed.inject(CartService).add({
      id: 100,
      title: 'Test item',
      description: 'A test product.',
      price: 12.5,
      category: 'Test',
      image: '/images/product-placeholder.svg',
      rating: 4.5
    });
    fixture.detectChanges();

    const paymentOptions = fixture.nativeElement.querySelectorAll('input[name="paymentMethod"]');
    expect(paymentOptions).toHaveLength(7);

    const paypalOption = fixture.nativeElement.querySelector('input[value="paypal"]') as HTMLInputElement | null;
    expect(paypalOption).not.toBeNull();
    paypalOption!.click();
    fixture.detectChanges();

    expect(paypalOption!.checked).toBe(true);

    fixture.componentInstance.checkout();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Your demo order selected PayPal');
    expect(fixture.nativeElement.textContent).toContain('No payment was collected');
  });
});
