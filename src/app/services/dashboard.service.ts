import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, delay, map, of, retry, tap } from 'rxjs';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = 'https://fakestoreapi.com/users';

  constructor(private http: HttpClient) {}

  // Get all users with error handling and retry logic
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      delay(500), // Small delay to show loading state (optional)
      retry(2), // Retry failed requests up to 2 times
      tap((users) => console.log('Fetched users:', users)), // Log for debugging
      catchError((error) => {
        console.error('Error fetching users:', error);
        return of([]); // Return empty array on error
      })
    );
  }

  // Get user count (optional)
  getUserCount(): Observable<number> {
    return this.getAllUsers().pipe(map((users) => users.length));
  }

  // Get user by ID (optional)
  getUserById(id: number): Observable<User | undefined> {
    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(
      catchError((error) => {
        console.error(`Error fetching user ${id}:`, error);
        return of(undefined);
      })
    );
  }
}
