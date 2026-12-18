
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/authServices';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="auth-page">
      <div class="auth-card">
        <div class="auth-mark">m</div>
        <p class="eyebrow">{{ registering ? 'A GOOD PLACE TO START' : 'WELCOME BACK' }}</p>
        <h1>{{ registering ? 'Make yourself at home.' : 'Good to see you.' }}</h1>
        <p class="auth-subtitle">{{ registering ? 'Create an account to keep your favorite finds close.' : 'Sign in to pick up where you left off.' }}</p>
        @if (!registering) {
          <div class="demo-hint">
            <strong>Try the admin demo</strong>
            <span>Email: admin&#64;store.demo · Password: admin123</span>
            <button type="button" (click)="fillDemo()">Use demo credentials</button>
          </div>
        }
        <form #authForm="ngForm" (ngSubmit)="submit()" class="auth-form">
          @if (registering) {
            <label>Your name<input name="name" [(ngModel)]="name" required minlength="2" autocomplete="name" placeholder="How should we call you?"></label>
          }
          <label>Email address<input name="email" type="email" [(ngModel)]="email" required email autocomplete="email" placeholder="you@example.com"></label>
          <label>Password<input name="password" type="password" [(ngModel)]="password" required minlength="6" [autocomplete]="registering ? 'new-password' : 'current-password'" placeholder="At least 6 characters"></label>
          @if (error()) {
            <p class="auth-error">{{ error() }}</p>
          }
          <button type="submit" class="auth-submit" [disabled]="!authForm.valid">{{ registering ? 'Create account' : 'Sign in' }} <span>→</span></button>
        </form>
        <p class="auth-switch">{{ registering ? 'Already have an account?' : 'New around here?' }}
          <button type="button" (click)="toggleMode()">{{ registering ? 'Sign in' : 'Create an account' }}</button>
        </p>
        <p class="demo-disclaimer">Demo only: account data is stored in this browser and is not secure for production.</p>
      </div>
    </section>
    `,
  styles: [`
    .auth-page { min-height: 640px; padding: 55px 20px; display: grid; place-items: center; background: #f5f4ee; }
    .auth-card { width: min(440px,100%); padding: 38px; background: #fff; box-shadow: 0 15px 50px #253b3010; }
    .auth-mark { width: 42px; height: 42px; margin: 0 auto 19px; border-radius: 50%; display: grid; place-items: center; color: #355a3e; background: #e4ede3; font: 700 25px Georgia,serif; }
    .eyebrow { color: #788273; text-align: center; font-size: 9px; font-weight: 700; letter-spacing: .18em; }
    h1 { margin: 10px 0; color: #293d31; text-align: center; font: 400 clamp(27px,5vw,34px) Georgia,serif; letter-spacing: -.04em; }
    .auth-subtitle { margin: 0 0 22px; color: #858980; text-align: center; font-size: 12px; line-height: 1.6; }
    .demo-hint { display: grid; gap: 7px; padding: 12px; margin-bottom: 20px; border: 1px solid #e8dfc9; background: #fbf8ef; color: #796a4d; font-size: 10px; }
    .demo-hint strong { color: #615438; font-size: 11px; }.demo-hint button { justify-self: start; padding: 0; border: 0; background: none; color: #527254; text-decoration: underline; font: inherit; cursor: pointer; }
    .auth-form { display: flex; flex-direction: column; gap: 14px; }.auth-form label { display: flex; flex-direction: column; gap: 6px; color: #566257; font-size: 10px; }
    .auth-form input { padding: 12px; border: 1px solid #e4e6df; outline-color: #9baa94; color: #34443a; font: inherit; font-size: 12px; }
    .auth-submit { display: flex; justify-content: space-between; padding: 14px; border: 0; margin-top: 3px; background: #253b30; color: white; font: inherit; font-size: 11px; cursor: pointer; }.auth-submit:disabled { opacity: .45; cursor: not-allowed; }.auth-error { margin: 0; color: #a1463b; font-size: 11px; }
    .auth-switch { margin: 20px 0 0; color: #81857c; text-align: center; font-size: 10px; }.auth-switch button { padding: 0 0 0 4px; border: 0; background: none; color: #527254; text-decoration: underline; font: inherit; cursor: pointer; }
    .demo-disclaimer { margin: 23px 0 0; padding-top: 14px; border-top: 1px solid #f0f0eb; color: #999b93; text-align: center; font-size: 9px; line-height: 1.6; }
    @media (max-width: 500px) { .auth-card { padding: 28px 22px; } }
  `]
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly error = signal('');
  registering = false;
  name = '';
  email = '';
  password = '';

  fillDemo(): void {
    this.email = 'admin@store.demo';
    this.password = 'admin123';
  }

  toggleMode(): void {
    this.registering = !this.registering;
    this.error.set('');
  }

  submit(): void {
    const success = this.registering
      ? this.auth.register(this.name, this.email, this.password)
      : this.auth.login(this.email, this.password);
    if (!success) {
      this.error.set(this.registering
        ? 'That email is already registered. Try signing in instead.'
        : 'We could not find a matching account. Check your email and password.');
      return;
    }
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    const destination = returnUrl === '/admin' && this.auth.isAdmin() ? '/admin' : '/';
    void this.router.navigateByUrl(destination);
  }
}
