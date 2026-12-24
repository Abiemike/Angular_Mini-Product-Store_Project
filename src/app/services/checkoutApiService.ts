import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CheckoutItem {
  productId: number;
  quantity: number;
}

export interface CheckoutSession {
  url: string;
}

export interface CheckoutPaymentStatus {
  status: string;
  paid: boolean;
}

@Injectable({ providedIn: 'root' })
export class CheckoutApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl.replace(/\/+$/, '');

  createSession(items: CheckoutItem[]): Observable<CheckoutSession> {
    return this.http.post<CheckoutSession>(`${this.apiUrl}/api/checkout/sessions`, { items });
  }

  getPaymentStatus(sessionId: string): Observable<CheckoutPaymentStatus> {
    return this.http.get<CheckoutPaymentStatus>(
      `${this.apiUrl}/api/checkout/sessions/${encodeURIComponent(sessionId)}`
    );
  }
}
