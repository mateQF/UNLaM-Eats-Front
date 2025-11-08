import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-payment-return',
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="card">
        <h1>Resultado del pago</h1>
        <div class="hr"></div>
        <p><strong>Estado:</strong> {{ status || 'desconocido' }}</p>
        <p><strong>Payment ID:</strong> {{ paymentId }}</p>
        <p><strong>Preference ID:</strong> {{ prefId }}</p>
        <p><strong>External Ref:</strong> {{ externalRef }}</p>
        <p><strong>Merchant Order ID:</strong> {{ moId }}</p>
        <div class="hr"></div>
        <button class="btn" (click)="goHome()">Volver</button>
      </div>
    </div>
  `,
})
export class PaymentReturnComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  status = '';
  paymentId = '';
  prefId = '';
  externalRef = '';
  moId = '';

  constructor() {
    this.route.queryParamMap.subscribe((q) => {
      this.status = (q.get('status') || '').toLowerCase();
      this.paymentId = q.get('paymentId') || '';
      this.prefId = q.get('prefId') || '';
      this.externalRef = q.get('externalRef') || '';
      this.moId = q.get('moId') || '';
    });
  }
  goHome() {
    this.router.navigateByUrl('/pagar');
  }
}
