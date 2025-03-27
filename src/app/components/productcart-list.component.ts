import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service'; // Import CartService
import { Observable } from 'rxjs'; // Import Observable
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { Products } from '../interface/products';

@Component({
  selector: 'app-productcart-list', // Selector for the component
  templateUrl: './productcart-list.component.html', // Import HTML template
  imports: [CommonModule],
  //styleUrls: ['./product-list.component.css'] // Import CSS styles
})
export class ProductcartListComponent implements OnInit {
  [x: string]: any;
  cart: any;
  //constructor(private cartService: CartService) {}

  // Properly define removeItem as a method

  products: Products[] = [
    {
      id: 1,
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 109.95,
      description:
        'Your perfect pack for everyday use and walks in the forest...',
      category: "men's clothing",
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    },

    // Add more products as needed
  ];

  quantities: { [key: number]: number } = {};

  constructor(private cartService: CartService) {}
  total: number = 0; // Properly define as a class property
  // Example: Calculate total
  calculateTotal() {
    this.total = this.cartService.getTotal();
  }
  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }
  updateQuantity(productId: number, event: any): void {
    const quantity = Number((event.target as HTMLInputElement).value);
    if (!isNaN(quantity)) {
      this.cartService.updateQuantity(productId, quantity);
    }
  }
  //  Properly define clearCart as a method
  clearCart(): void {
    this.cartService.clearCart();
  }
  ngOnInit(): void {
    this.products.forEach((product) => {
      this.quantities[product.id] = 1;
    });
    this.calculateTotal();
    this.onCreateUser();
  }

  addToCart(product: Product): void {
    const quantity = this.quantities[product.id] || 1;
    this.cartService.addToCart(product, quantity);
  }

  //
  onCreateUser(): void {
    this['userService'].createProducts(this.products).subscribe(
      (Response: any) => console.log(Response),
      (error: any) => console.log(error),
      () => console.log('you are created')
    );
  }
  onGetUsers(): void {
    this['userService'].getAllUsers().subscribe(
      (Response: any) => console.table(Response),
      (error: any) => console.log(error),
      () => console.log('done')
    );
  }
  onGetUser(): void {
    this['userService'].getUser().subscribe(
      (Response: any) => console.log(Response),
      (error: any) => console.log(error),
      () => console.log('you are done')
    );
  }
}
