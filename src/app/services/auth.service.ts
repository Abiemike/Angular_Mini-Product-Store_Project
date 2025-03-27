import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  #loggedIn = signal(false);

  isLoggedIn = this.#loggedIn.asReadonly();

  login(p0: string, p1: string) {
    this.#loggedIn.set(true);
    localStorage.setItem(
      'USER_LOGIN',
      JSON.stringify({ username: p0, password: p1 })
    );
  }

  logout() {
    this.#loggedIn.set(false);
    localStorage.removeItem('USER_LOGIN');
  }
}
