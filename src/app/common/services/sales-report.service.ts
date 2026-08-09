import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class SalesReportService {

  constructor(private supabase: SupabaseService) { }

  // Line-item sales report built from completed payments within a date range
  getSalesReport(startDate: string, endDate: string): Observable<any[]> {
    return from(this.fetchSalesReport(startDate, endDate));
  }

  private async fetchSalesReport(startDate: string, endDate: string): Promise<any[]> {
    const { data: payments, error } = await this.supabase.client
      .from('payments')
      .select('id, payment_date, quotation_request_id')
      .eq('payment_status', 'Completed')
      .gte('payment_date', startDate)
      .lte('payment_date', `${endDate}T23:59:59`);
    if (error) { throw error.message; }

    const quotationRequestIds = (payments ?? []).map((p: any) => p.quotation_request_id);
    if (!quotationRequestIds.length) { return []; }

    const paymentDateByQr = new Map<number, string>();
    (payments ?? []).forEach((p: any) => paymentDateByQr.set(p.quotation_request_id, p.payment_date));

    const { data: items, error: itemsError } = await this.supabase.client
      .from('quotation_items')
      .select('quotation_request_id, quantity, subtotal, product:products(name)')
      .in('quotation_request_id', quotationRequestIds);
    if (itemsError) { throw itemsError.message; }

    return (items ?? []).map((item: any, index: number) => ({
      id: index + 1,
      product: item.product?.name ?? 'Unknown',
      quantity: item.quantity,
      totalSales: Number(item.subtotal),
      date: (paymentDateByQr.get(item.quotation_request_id) ?? '').slice(0, 10)
    }));
  }

}
