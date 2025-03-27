import { Component, inject, input } from '@angular/core';
import {
  ActivatedRoute,
  ParamMap,
  Router,
  RouterModule,
} from '@angular/router';
import { map } from 'rxjs';
import { UsersService } from '../../services/user.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterModule],
  template: `
    <h1>Product Details page</h1>
    <div class="container d-flex justify-content-center">
      <ul class="list-group mt-5 text-white">
        <li
          class="list-group-item d-flex justify-content-between align-content-center"
        >
          <div class="d-flex flex-row">
            <img
              src="https://img.icons8.com/color/100/000000/folder-invoices.png"
              width="40"
            />
            <div class="ml-2">
              <h6 class="mb-0">Ogivet Maither</h6>
              <div class="about">
                <span>22 Files</span>
                <span>Jan 21, 2020</span>
              </div>
            </div>
          </div>
          <div class="check">
            <input type="checkbox" name="a" />
          </div>
        </li>

        <li
          class="list-group-item d-flex justify-content-between align-content-center"
        >
          <div class="d-flex flex-row">
            <img
              src="https://img.icons8.com/color/100/000000/folder-invoices.png"
              width="40"
            />
            <div class="ml-2">
              <h6 class="mb-0">Macan Worldgroup</h6>
              <div class="about">
                <span>62 Files</span>
                <span>Jan 22, 2020</span>
              </div>
            </div>
          </div>
          <div class="check">
            <input type="checkbox" name="a" />
          </div>
        </li>

        <li
          class="list-group-item d-flex justify-content-between align-content-center"
        >
          <div class="d-flex flex-row">
            <img
              src="https://img.icons8.com/color/100/000000/folder-invoices.png"
              width="40"
            />
            <div class="ml-2">
              <h6 class="mb-0">Organ parts</h6>
              <div class="about">
                <span>82 Files</span>
                <span>Jan 29, 2020</span>
              </div>
            </div>
          </div>
          <div class="check">
            <input type="checkbox" name="a" />
          </div>
        </li>

        <li
          class="list-group-item d-flex justify-content-between align-content-center"
        >
          <div class="d-flex flex-row">
            <img
              src="https://img.icons8.com/color/100/000000/folder-invoices.png"
              width="40"
            />
            <div class="ml-2">
              <h6 class="mb-0">Engine parts</h6>
              <div class="about">
                <span>182 Files</span>
                <span>Jan 29, 2020</span>
              </div>
            </div>
          </div>
          <div class="check">
            <input type="checkbox" name="a" />
          </div>
        </li>

        <li
          class="list-group-item d-flex justify-content-between align-content-center"
        >
          <div class="d-flex flex-row">
            <img
              src="https://img.icons8.com/color/100/000000/folder-invoices.png"
              width="40"
            />
            <div class="ml-2">
              <h6 class="mb-0">Turbine parts</h6>
              <div class="about">
                <span>802 Files</span>
                <span>Jan 29, 2020</span>
              </div>
            </div>
          </div>
          <div class="check">
            <input type="checkbox" name="a" />
          </div>
        </li>
      </ul>
    </div>
  `,
})
export class ProductDetailsComponent {
  userId = input<string>();
  ngOnInit() {
    console.log('Product Page', this.userId());
  }
}
