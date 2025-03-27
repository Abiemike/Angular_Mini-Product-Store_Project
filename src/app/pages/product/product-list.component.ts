import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { HttpClientModule } from '@angular/common/http'; // Import HttpClientModule
import { ProductService } from '../../services/product.service'; // Import ProductService
@Component({
  selector: 'app-product-list',
  standalone: true, // Mark as standalone
  imports: [CommonModule, FormsModule, HttpClientModule], // Import FormsModule here
  template: `<div class="product-list">
    <!-- Product Grid -->
    <h1>Current Products</h1>

    <div class="product-grid">
      <div *ngFor="let product of products" class="product-card">
        <h3>{{ product.title }}</h3>
        <p>{{ product.description }}</p>
        <button class="btn btn-primary" (click)="addToCart(product.id)">
          Add to Cart
          <span class="badge bg-primary">{{ product.quantity }}</span>
          <span class="badge bg-secondary">{{ product.price }}</span>

          <p>{{ product.body }}</p>
        </button>
      </div>

      <!-- Add Product Form -->
      <div><hr class="hr" /></div>
      <div class="add-product-form">
        <h2>Add a New Product</h2>
        <form (ngSubmit)="addProduct()">
          <div>
            <label for="title">Product Id:</label>
            <input
              type="text"
              id="title"
              [(ngModel)]="newProduct.id"
              name="title"
              required
            />
          </div>
          <div>
            <label for="title">Product Title:</label>
            <input
              type="text"
              id="producttitle"
              [(ngModel)]="newProduct.title"
              name="producttitle"
              required
            />
          </div>
          <div>
            <label for="title">Product Price:</label>
            <input
              type="text"
              id="productprice"
              [(ngModel)]="newProduct.price"
              name="productprice"
              required
            />
          </div>
          <div>
            <label for="body">Product Description:</label>
            <textarea
              id="body"
              [(ngModel)]="newProduct.description"
              name="body"
              required
            ></textarea>
          </div>
          <div>
            <label for="title">Product Catagory:</label>
            <input
              type="text"
              id="Productcatagory"
              [(ngModel)]="newProduct.category"
              name="Productcatagory"
              required
            />
          </div>
          <div>
            <label for="title">Product Image:</label>
            <input
              type="text"
              id="Imangtitle"
              [(ngModel)]="newProduct.image"
              name="Imangtitle"
              required
            />
          </div>
          <button type="submit">Add Product</button>
        </form>
      </div>
    </div>
  </div>`,
})
export class ProductListComponent implements OnInit {
  addToCart(arg0: any) {
    throw new Error('Method not implemented.');
  }
  products: any[] = []; // Array to store products
  newProduct = {
    id: '',
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
  }; // Object to store new product data

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  // Fetch products from the API
  fetchProducts(): void {
    this.productService.getProducts().subscribe(
      (data) => {
        this.products = data;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }

  // Add a new product
  addProduct(): void {
    if (this.newProduct.title && this.newProduct.id) {
      this.productService.addProduct(this.newProduct).subscribe(
        (data) => {
          this.products.unshift(data); // Add the new product to the top of the list
          this.newProduct = {
            id: '',
            title: '',
            price: '',
            description: '',
            category: '',
            image: '',
          }; // Reset the form
        },
        (error) => {
          console.error('Error adding product:', error);
        }
      );
    } else {
      alert('Please fill out all fields.');
    }
  }
}
