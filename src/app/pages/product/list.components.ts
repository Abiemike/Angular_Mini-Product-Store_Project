import { Component } from '@angular/core';

import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
  imports: [CommonModule, ReactiveFormsModule],
})
export class ListComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'Product 1',
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 10.99,
      description: 'Description 1',
      category: 'Electronics',
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
      selected: false,
    },

    {
      id: 2,
      name: 'Product 2',
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 19.99,
      description: 'Description 2',
      category: 'Electronics',
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
      selected: false,
    },
    {
      id: 3,
      name: 'Product 3',
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 5.99,
      description: 'Description 3',
      category: 'Electronics',
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
      selected: false,
    },
    {
      id: 1,
      name: 'Product 1',
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 10.99,
      description: 'Description 1',
      category: 'Electronics',
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
      selected: false,
    },
  ];

  quantities: { [key: number]: number } = {};

  constructor(private cartService: CartService) {
    this.products.forEach((p) => (this.quantities[p.id] = 1));
  }

  toggleSelection(product: Product): void {
    product.selected = !product.selected;
  }

  addSelectedToCart(): void {
    this.products
      .filter((p) => p.selected)
      .forEach((p) => {
        this.cartService.addToCart(p, this.quantities[p.id]);
        p.selected = false; // Reset selection
      });
  }
}
