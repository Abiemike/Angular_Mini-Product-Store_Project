import { Routes } from '@angular/router';
import { AdminPage } from './pages/adminPage';
import { CartPage } from './pages/cartPage';
import { HomeComponent } from './pages/homeComponent';
import { LoginPage } from './pages/loginPage';
import { ProductDetailPage } from './pages/productDetail';
import { adminGuard } from './services/authGuard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Shop | Natan Mini Market' },
  { path: 'products/:id', component: ProductDetailPage, title: 'Product details | Natan Mini Market' },
  { path: 'cart', component: CartPage, title: 'Your bag | Natan Mini Market' },
  { path: 'login', component: LoginPage, title: 'Sign in | Natan Mini Market' },
  { path: 'admin', component: AdminPage, canActivate: [adminGuard], title: 'Store admin | Natan Mini Market' },
  { path: '**', redirectTo: '' }
];
