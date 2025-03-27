import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ProductComponent } from './pages/product/product.component';
import { CartComponent } from './pages/cart.component';
import { DashboardComponent } from './pages/dashboard.component';
import { NotFoundComponent } from './pages/not-found.component';
import { authGuard } from './services/auth.guard'; // You'll need to create this guard
import { LoginComponent } from './pages/user/login.component';
import { ProductDetailsComponent } from './pages/product/product-details.component';
import { ProductListComponent } from './pages/product/product-list.component';
import { ProductcartListComponent } from './components/productcart-list.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomeComponent },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'user',
    component: LoginComponent,
    title: 'login ',
  },

  { path: 'product/product-list', component: ProductListComponent },
  { path: 'product/details/:id', component: ProductDetailsComponent },
  {
    path: 'product',
    component: ProductComponent,
  },
  { path: 'login', component: LoginComponent },
  { path: 'cart', component: ProductcartListComponent },
  { path: 'productcart-list', component: ProductcartListComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', component: NotFoundComponent },
];
