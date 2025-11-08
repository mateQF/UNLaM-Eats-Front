import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../enviroments/environment';

const API_BASE = environment.apiBase;

export type CreatePaymentDTO = {
  orderId: number;
  userId: number;
  amountCents: number;
  currency: 'ARS' | 'EUR' | 'USD';
  method: 'card' | 'cash' | 'transfer' | 'pix';
  description?: string;
  provider: string;
};

@Injectable({ providedIn: 'root' })
export class PaymentsApi {
  private http = inject(HttpClient);

  // TODO: jwt auth
  private authHeaders(): HttpHeaders {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    // headers['Authorization'] = 'Bearer <TOKEN>';
    return new HttpHeaders(headers);
  }

  async createPayment(dto: CreatePaymentDTO, idemKey?: string) {
    let headers = this.authHeaders();
    if (idemKey) headers = headers.set('idempotency-key', idemKey);
    return await firstValueFrom(this.http.post(`${API_BASE}/payments`, dto, { headers }));
  }

  async initiateCheckout(paymentId: number) {
    const headers = this.authHeaders();
    return await firstValueFrom(
      this.http.post<{ preferenceId: string; initPoint?: string; sandboxInitPoint?: string }>(
        `${API_BASE}/payments/${paymentId}/checkout`,
        {},
        { headers }
      )
    );
  }
}
