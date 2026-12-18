import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StoreUser } from '../models/productsModel';

const SESSION_KEY = 'mini-store-session';
const USERS_KEY = 'mini-store-users';
const DEMO_ADMIN: StoreUser = {
  name: 'Store Admin',
  email: 'admin@store.demo',
  password: 'admin123',
  role: 'admin'
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly router = inject(Router);
  private readonly userState = signal<StoreUser | null>(null);
  readonly user = this.userState.asReadonly();
  readonly isLoggedIn = computed(() => this.userState() !== null);
  readonly isAdmin = computed(() => this.userState()?.role === 'admin');

  constructor() {
    afterNextRender(() => {
      const user = this.loadSession();
      this.userState.set(user);
      const returnUrl = this.router.parseUrl(this.router.url).queryParams['returnUrl'];
      if (user?.role === 'admin' && returnUrl === '/admin') {
        void this.router.navigateByUrl('/admin');
      }
    });
  }

  login(email: string, password: string): boolean {
    const user = this.getUsers().find(item =>
      item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
    );
    if (!user) return false;
    this.setSession(user);
    return true;
  }

  register(name: string, email: string, password: string): boolean {
    const users = this.getUsers();
    if (users.some(user => user.email.toLowerCase() === email.trim().toLowerCase())) return false;
    const user: StoreUser = { name: name.trim(), email: email.trim(), password, role: 'customer' };
    users.push(user);
    if (this.isBrowser) localStorage.setItem(USERS_KEY, JSON.stringify(users));
    this.setSession(user);
    return true;
  }

  logout(): void {
    this.userState.set(null);
    if (this.isBrowser) localStorage.removeItem(SESSION_KEY);
  }

  private getUsers(): StoreUser[] {
    if (!this.isBrowser) return [DEMO_ADMIN];
    const saved = localStorage.getItem(USERS_KEY);
    if (!saved) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_ADMIN]));
      return [DEMO_ADMIN];
    }
    try {
      const users: unknown = JSON.parse(saved);
      if (Array.isArray(users) && users.every(this.isUser)) return users;
    } catch (error) {
      console.warn('Saved account data could not be read; resetting to the demo admin account.', error);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_ADMIN]));
    return [DEMO_ADMIN];
  }

  private loadSession(): StoreUser | null {
    if (!this.isBrowser) return null;
    const saved = localStorage.getItem(SESSION_KEY);
    if (!saved) return null;
    try {
      const user: unknown = JSON.parse(saved);
      return this.isUser(user) ? user : null;
    } catch (error) {
      console.warn('Saved sign-in session could not be read.', error);
      return null;
    }
  }

  private setSession(user: StoreUser): void {
    this.userState.set(user);
    if (this.isBrowser) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  private isUser(value: unknown): value is StoreUser {
    if (typeof value !== 'object' || value === null) return false;
    const user = value as Record<string, unknown>;
    return typeof user['name'] === 'string'
      && typeof user['email'] === 'string'
      && typeof user['password'] === 'string'
      && (user['role'] === 'admin' || user['role'] === 'customer');
  }
}
