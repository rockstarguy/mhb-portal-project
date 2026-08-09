import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';
import { Payment } from '../models/payment';

const PAYMENT_SELECT = '*, quotation_request:quotation_requests(quotation_number, valid_until, customer:customers(company_name))';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private supabase: SupabaseService) {}

  // Fetch all payments, most recent first
  getPayments(): Observable<Payment[]> {
    return from(this.fetchPayments());
  }

  private async fetchPayments(): Promise<Payment[]> {
    const { data, error } = await this.supabase.client
      .from('payments')
      .select(PAYMENT_SELECT)
      .order('payment_date', { ascending: false });
    if (error) { throw error.message; }
    return (data as unknown as Payment[]) ?? [];
  }

  // Update payment details (e.g. payment_status -> 'Completed' triggers stock deduction server-side)
  updatePayment(paymentId: number, updatedData: any): Observable<Payment> {
    return from(this.doUpdatePayment(paymentId, updatedData));
  }

  private async doUpdatePayment(paymentId: number, updatedData: any): Promise<Payment> {
    const { data, error } = await this.supabase.client
      .from('payments')
      .update(updatedData)
      .eq('id', paymentId)
      .select(PAYMENT_SELECT)
      .single();
    if (error) { throw error.message; }
    return data as unknown as Payment;
  }

}
