import { Component, inject, input } from '@angular/core';
import {
  Router,
  RouterModule,
} from '@angular/router';
import { ProductListComponent } from './product-list.component';

@Component({
  selector: 'app-product',
  imports: [RouterModule, ProductListComponent],
  standalone: true,

  template: `<app-product-list></app-product-list>`,
})
export class ProductComponent {
  router = inject(Router);
  userId = input<string>();
  ngOnInit() {
    //console.log('CONTACT PAGE', this.userId());
    console.log('Product Page', this.userId());
  }

  goHome() {
    // this.router.navigateByUrl('/product');
  }
}
