import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PaymentsApi } from '../../services/payment.api';

function moneyToCents(input: string | number): number {
  if (typeof input === 'number') return Math.round(input * 100);
  let s = (input ?? '').toString().trim();
  if (!s) return 0;

  if (s.includes('.') && s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else {
    s = s.replace(/,/g, '');
  }

  const value = Number(s);
  if (Number.isNaN(value)) return 0;
  return Math.round(value * 100);
}

@Component({
  standalone: true,
  selector: 'app-pay-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pay-page.component.html',
})
export class PayPageComponent {
  private fb = inject(FormBuilder);
  private api = inject(PaymentsApi);

  loading = signal(false);
  error = signal<string | null>(null);

  form = this.fb.group({
    orderId: [1, [Validators.required, Validators.min(1)]],
    userId: [1, [Validators.required, Validators.min(1)]],
    amountPesos: ['25.00', [Validators.required]],
    currency: ['ARS', [Validators.required]],
    method: ['card', [Validators.required]],
    description: ['Pago inicial - pedido 1001'],
    provider: ['mercadopago', [Validators.required]],
  });

  get amountPesos() {
    return this.form.controls.amountPesos.value || '0';
  }

  get totalPreview(): string {
    const n = moneyToCents(this.amountPesos) / 100;
    return n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS' });
  }

  async onSubmit() {
    this.error.set(null);
    if (this.form.invalid) return;
    this.loading.set(true);
    try {
      const amountCents = moneyToCents(this.form.value.amountPesos!);

      if (amountCents < 1) throw new Error('Ingresá un monto válido (> $0,00)');

      const dto = {
        orderId: this.form.value.orderId!,
        userId: this.form.value.userId!,
        amountCents, // 👈 en centavos
        currency: this.form.value.currency! as 'ARS' | 'EUR' | 'USD',
        method: this.form.value.method! as 'card' | 'cash' | 'transfer' | 'pix',
        description: this.form.value.description || undefined,
        provider: 'mercadopago' as 'mercadopago',
      };

      const payment: any = await this.api.createPayment(dto);
      const pref = await this.api.initiateCheckout(payment.id);
      const url = pref.initPoint || pref.sandboxInitPoint;
      if (!url) throw new Error('No se recibió initPoint/sandboxInitPoint');

      window.location.href = url;
    } catch (e: any) {
      this.error.set(e?.error?.message || e?.message || 'Error inesperado');
    } finally {
      this.loading.set(false);
    }
  }
}
