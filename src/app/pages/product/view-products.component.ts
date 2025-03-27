import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";




@Component({
  selector: "app-view-products",
  imports: [CommonModule],
  template: `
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
  `,
  styleUrls: []
})
export class ViewProductsComponent {
addToCart(arg0: any) {
throw new Error('Method not implemented.');
}
    productService: any;
    products: any;
    fetchProducts(): void {
        this.productService.getProducts().subscribe(
          (data: any) => {
            this.products = data;
          },
          (error:any) => {
            console.error('Error fetching products:', error);
          }
        );
      }
}