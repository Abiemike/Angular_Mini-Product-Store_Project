import { CanMatchFn, Router, RedirectCommand } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authGuard: CanMatchFn = (): boolean | RedirectCommand => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }
  return new RedirectCommand(router.parseUrl('/login'));
};
