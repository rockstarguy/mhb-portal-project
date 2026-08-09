import { Component, OnInit } from '@angular/core';
import { Payment } from '../../common/models/payment';
import { PaymentService } from '../../common/services/payment.service';
import { ToastService } from '../../common/components/toast/toast.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html'
})
export class PaymentComponent implements OnInit {

  payments: Payment[] = [];
  filterText = '';
  selectedPayment: any = null;
  updatedStatus = '';
  loading = false;
  saving = false;
  paymentDialog = false;

  constructor(private paymentService: PaymentService, private toast: ToastService) {}

  ngOnInit(): void {
    this.loading = true;
    this.fetchPayments();
  }

  get filteredPayments(): Payment[] {
    if (!this.filterText.trim()) { return this.payments; }
    const needle = this.filterText.trim().toLowerCase();
    return this.payments.filter((p: any) =>
      (p.transaction_reference || '').toLowerCase().includes(needle) ||
      (p.quotation_request?.customer?.company_name || '').toLowerCase().includes(needle)
    );
  }

  fetchPayments(): void {
    this.paymentService.getPayments().subscribe({
      next: (data: Payment[]) => {
        this.payments = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load payments' });
      }
    });
  }

  selectPayment(payment: any): void {
    this.paymentDialog = true;
    this.selectedPayment = { ...payment };
    this.updatedStatus = payment.payment_status;
  }

  hideDialog(): void {
    this.paymentDialog = false;
    this.selectedPayment = null;
  }

  updatePayment(): void {
    if (!this.selectedPayment) { return; }
    this.saving = true;

    this.paymentService.updatePayment(this.selectedPayment.id, { payment_status: this.updatedStatus }).subscribe({
      next: () => {
        this.saving = false;
        this.paymentDialog = false;
        this.selectedPayment = null;
        this.toast.add({ severity: 'success', summary: 'Payment updated' });
        this.fetchPayments();
      },
      error: () => {
        this.saving = false;
        this.toast.add({ severity: 'error', summary: 'Failed to update payment' });
      }
    });
  }

}
