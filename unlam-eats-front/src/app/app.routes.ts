import { Routes } from '@angular/router';
import { PayPageComponent } from './pages/pay-page/pay-page.component';
import { PaymentReturnComponent } from './pages/payment-return/payment-return.component';

export const routes: Routes = [
  { path: '', redirectTo: 'pagar', pathMatch: 'full' },
  { path: 'pagar', component: PayPageComponent },
  { path: 'gracias', component: PaymentReturnComponent }, // success
  { path: 'pendiente', component: PaymentReturnComponent }, // pending
  { path: 'error', component: PaymentReturnComponent }, // failure
  { path: '**', redirectTo: 'pagar' },
];
