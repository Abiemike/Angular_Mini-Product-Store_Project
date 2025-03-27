import { Component } from '@angular/core';

@Component({
  selector: 'app-banner',
  template: `
    <div class="banner">
      <h3>Welcome to Our Mini Product Store</h3>
      <div class="product-grid">
        <!-- Product 1 -->
        <div class="product-card">
          <img
            src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:
            ANd9GcQ67Xd7hLrO7jj9e-Gv9_FBAR774igrMLgLMSpUZQbWJ-uZaVdCKGN0aHAhZFSdiW0yTnQBRgIj2tyNa4IFo9uJx1gEGpAb4-8iyA9WClgPtIGUooaT2JilT-_LZM5OioYuZH0xJiE&usqp=CAc"
            alt="Product 1"
          />
          <h3>Product 1</h3>
          <p>High-quality product with amazing features.</p>
          <p class="price">$19.99</p>
          <button>Add to Cart</button>
        </div>

        <!-- Product 2 -->
        <div class="product-card">
          <img src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg" />

          <h3>Product 2</h3>
          <p>Affordable and reliable for everyday use.</p>
          <p class="price">$29.99</p>
          <button>Add to Cart</button>
        </div>

        <!-- Product 3 -->
        <div class="product-card">
          <img
            src="https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"
            alt="Shirt"
          />
          <h3>Product 3</h3>
          <p>Premium design with advanced functionality.</p>
          <p class="price">$39.99</p>
          <button>Add to Cart</button>
        </div>

        <!-- Product 4 -->
        <div class="product-card">
          <img
            src="https://pixabay.com/illustrations/refreshment-drinks-juice-drawing-9368874/"
            alt="Eco-friendly"
          />
          <h3>Product 4</h3>
          <p>Eco-friendly and sustainable product.</p>
          <p class="price">$49.99</p>
          <button>Add to Cart</button>
        </div>
      </div>

      <!-- Call-to-Action Button -->
      <div class="cta-button">
        <a href="product-details">View All Products</a>
      </div>
    </div>
  `,
})
export class BannerComponent {
  constructor() {}
}
