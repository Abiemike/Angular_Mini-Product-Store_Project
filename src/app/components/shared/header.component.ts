import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  styles: [
    `
      .currentActive {
        color: yellow;
        font-weight: bold;
      }
    `,
  ],
  template: `
    <nav class="navbar navbar-dark bg-dark navbar-expand rounded">
      <div class="container-fluid">
        <a routerLink="/" class="navbar-brand">My Store App</a>
        <div>
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a
                routerLink="/"
                routerLinkActive="currentActive"
                [routerLinkActiveOptions]="{ exact: true }"
                class="nav-link"
                >Home
              </a>
            </li>

            <li class="nav-item">
              <a
                routerLink="/product"
                routerLinkActive="currentActive"
                class="nav-link"
                >Products</a
              >
            </li>
            <li class="nav-item">
              <a
                routerLink="/productcart-list"
                routerLinkActive="currentActive"
                class="nav-link"
                ><li><i class="bi bi-cart"></i>Cart</li>
              </a>
            </li>
            <li class="nav-item">
              <a
                routerLink="/dashboard"
                routerLinkActive="currentActive"
                class="nav-link"
                >Dashboard</a
              >
            </li>
            <!-- routerlink -->
            <li class="nav-item">
              <a
                routerLink="/contact"
                routerLinkActive="currentActive"
                class="nav-link"
              >
                <i class="bi bi-bell">Contact</i>
              </a>
            </li>
            <li class="nav-item">
              <a
                routerLink="/login"
                routerLinkActive="currentActive"
                class="nav-link"
                >User <i class="bi bi-bell"></i
              ></a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <nav class="navbar"></nav>
  `,
})
export class NavbarComponent {}
