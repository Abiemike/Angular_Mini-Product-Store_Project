import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
//import { catchError } from 'rxjs/operators';
import { environment } from '../../../public/enviroment/enviroment.prod';
import { Products } from '../interface/products';
//import { User } from '../interface/user';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private apiUrl = 'https://fakestoreapi.com/users';

  http = inject(HttpClient);

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>('https://fakestoreapi.com/products');
  }
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(this.apiUrl, user);
  }
  getUser(): Observable<Products> {
    return this.http.get<Products>('https://fakestoreapi.com/products');
  }

  createProducts(product: Products): Observable<Products> {
    return this.http.post<Products>(
      'https://fakestoreapi.com/products',
      product
    );
  }
  updateProducts(product: Products): Observable<Products> {
    return this.http.put<Products>(
      'https://fakestoreapi.com/products',
      product
    );
  }
}
export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}
