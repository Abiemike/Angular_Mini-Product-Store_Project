import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";   
import { HttpClientModule } from "@angular/common/http";
import { RouterModule } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-add-product",
  imports: [CommonModule, FormsModule,ReactiveFormsModule , RouterModule],
  template: `
    <h1>Add Product</h1>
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
  `,
})
export class AddProductComponent {
  newProduct = {
    id: "",
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  };

  addProduct() {
    console.log(this.newProduct);
  }
}       