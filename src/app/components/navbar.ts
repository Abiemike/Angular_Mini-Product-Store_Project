
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/authServices';
import { CartService } from '../pages/cartServices';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="top-note">A little more thoughtful. A lot more you.</div>
      <nav class="nav-shell" aria-label="Main navigation">
        <a class="brand" routerLink="/" (click)="closeMenu()" aria-label="Natan Mini Market home">
          <span class="brand-mark">m</span><span>Natan Mini Market</span>
        </a>
        <button class="menu-toggle" type="button" (click)="menuOpen.set(!menuOpen())"
          [attr.aria-expanded]="menuOpen()" aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>
        <div class="nav-links" [class.nav-open]="menuOpen()">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
          (click)="closeMenu()">Shop</a>
          <a routerLink="/#about" (click)="closeMenu()">Our story</a>
          <a routerLink="/cart" routerLinkActive="active" class="cart-link" (click)="closeMenu()">
            Bag <span class="cart-count">{{ cart.itemCount() }}</span>
          </a>
          @if (auth.user(); as user) {
            @if (user.role === 'admin') {
              <a routerLink="/admin" routerLinkActive="active"
              (click)="closeMenu()">Manage</a>
            }
            <span class="nav-welcome">Hi, {{ user.name.split(' ')[0] }}</span>
            <button type="button" class="nav-action" (click)="logout()">Sign out</button>
          } @else {
            <a routerLink="/login" routerLinkActive="active" (click)="closeMenu()">Sign in</a>
          }
        </div>
      </nav>
    </header>
    `,
  styles: [`
    :host { display: block; position: relative; z-index: 5; }
    .site-header { background: #fff; border-bottom: 1px solid #eeeae5; }
    .top-note { background: #1d3128; color: #e8eee8; text-align: center; padding: 8px 12px; font-size: 11px; letter-spacing: .13em; }
    .nav-shell { width: min(1200px, calc(100% - 48px)); min-height: 76px; margin: auto; display: flex; align-items: center; justify-content: space-between; }
    .brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: #1e3028; font: 600 20px/1 Georgia, serif; letter-spacing: -.04em; }
    .brand-mark { width: 31px; height: 31px; border-radius: 50%; display: grid; place-items: center; background: #dce8df; color: #244b38; font: 700 20px/1 Georgia, serif; }
    .nav-links { display: flex; align-items: center; gap: 30px; }
    .nav-links a, .nav-action { color: #5e625d; font-family: inherit; font-size: 13px; font-weight: 500; line-height: 1.3; text-decoration: none; border: 0; background: none; cursor: pointer; padding: 8px 0; }
    .nav-links a:hover, .nav-links a.active, .nav-action:hover { color: #24543a; }
    .cart-link { display: flex; align-items: center; gap: 8px; }
    .cart-count { min-width: 20px; height: 20px; padding: 0 5px; border-radius: 20px; display: inline-grid; place-items: center; background: #e9eee9; color: #244b38; font-size: 11px; }
    .nav-welcome { color: #777a74; font-size: 12px; }
    .menu-toggle { display: none; background: transparent; border: 0; padding: 8px; }
    .menu-toggle span { display: block; width: 22px; height: 2px; margin: 4px; background: #244b38; }
    @media (max-width: 680px) {
      .nav-shell { width: calc(100% - 32px); min-height: 66px; }
      .menu-toggle { display: block; cursor: pointer; }
      .nav-links { display: none; position: absolute; top: 100%; left: 0; right: 0; padding: 14px 22px 22px; background: #fff; border-bottom: 1px solid #eeeae5; box-shadow: 0 12px 20px #13241c12; align-items: stretch; gap: 6px; flex-direction: column; }
      .nav-links.nav-open { display: flex; }
      .nav-links a, .nav-action { padding: 10px 0; text-align: left; }
      .nav-welcome { padding: 7px 0; }
    }
  `]
})
export class NavbarComponent {
  readonly auth = inject(AuthService);
  readonly cart = inject(CartService);
  private readonly router = inject(Router);
  readonly menuOpen = signal(false);

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  logout(): void {
    this.auth.logout();
    this.closeMenu();
    void this.router.navigateByUrl('/');
  }
}