import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { User, UsersService } from './user.service';
import { Observable } from 'rxjs';
import { inject } from '@angular/core';

export const userResolver: ResolveFn<User[]> = (
  route: ActivatedRouteSnapshot
): Observable<User[]> => {
  const usersService = inject(UsersService);
  return usersService.getAllUsers();
};
