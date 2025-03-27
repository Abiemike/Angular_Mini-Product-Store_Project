import { Component } from '@angular/core';
import { BannerComponent } from '../components/banner.component';
import { LoginComponent } from './user/login.component';
import { ProductComponent } from './product/product.component';

@Component({
  selector: 'app-home',
  imports: [BannerComponent, ],
  template: ` <app-banner></app-banner> `,
})
export class HomeComponent {}
