import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';
import { QuotationRequest } from '../models/quotation';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface Quotation {
  customer: number;
  payment_terms: string;
  remarks: string;
  quotation_items: { product: number; quantity: number; unit_price: number }[];
}

const PAGE_SIZE = 10;
// `items` and `quotation_items` are aliased to the same embedded relation - different
// parts of the UI historically read one or the other.
const QUOTATION_SELECT = 'id, customer_reference, quotation_number, created_at, updated_at, status, payment_terms, ' +
  'valid_until, remarks, total_amount, customer:customers(*), ' +
  'items:quotation_items(id, quotation_request_id, quantity, unit_price, subtotal, product:products(*)), ' +
  'quotation_items:quotation_items(id, quotation_request_id, quantity, unit_price, subtotal, product:products(*))';

@Injectable({
  providedIn: 'root'
})
export class QuotationService {

  constructor(private supabase: SupabaseService) {}

  getAllQuotations(page: number): Observable<PaginatedResponse<QuotationRequest>> {
    return from(this.fetchQuotations(page));
  }

  private async fetchQuotations(page: number): Promise<PaginatedResponse<QuotationRequest>> {
    const pageNum = Number(page) > 0 ? Number(page) : 1;
    const start = (pageNum - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE - 1;

    const { data, count, error } = await this.supabase.client
      .from('quotation_requests')
      .select(QUOTATION_SELECT, { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(start, end);

    if (error) { throw error.message; }
    return { count: count ?? 0, next: null, previous: null, results: (data as unknown as QuotationRequest[]) ?? [] };
  }

  // Called from two different forms with two different naming conventions:
  // admin/quotation.component.ts sends {customerId, paymentTerms, remarks, items}
  // customer-home.component.ts sends {customer_id, payment_terms, valid_until, remarks}
  createQuotationRequest(quotationRequest: any): Observable<any> {
    return from(this.doCreateQuotationRequest(quotationRequest));
  }

  private async doCreateQuotationRequest(payload: any): Promise<any> {
    const insertRow: any = {
      customer_id: payload.customerId ?? payload.customer_id,
      payment_terms: payload.paymentTerms ?? payload.payment_terms,
      remarks: payload.remarks ?? ''
    };
    if (payload.valid_until) { insertRow.valid_until = payload.valid_until; }

    const { data: qr, error } = await this.supabase.client
      .from('quotation_requests')
      .insert(insertRow)
      .select()
      .single();
    if (error) { throw error.message; }

    const items = (payload.items ?? []).map((item: any) => ({
      quotation_request_id: qr.id,
      product_id: item.productId ?? item.product_id,
      quantity: item.quantity,
      unit_price: item.unitPrice ?? item.unit_price
    }));

    if (items.length) {
      const { error: itemsError } = await this.supabase.client.from('quotation_items').insert(items);
      if (itemsError) { throw itemsError.message; }
    }

    return qr;
  }

  getQuotation(id: number): Observable<QuotationRequest> {
    return from(this.fetchQuotationById(id));
  }

  private async fetchQuotationById(id: number): Promise<QuotationRequest> {
    const { data, error } = await this.supabase.client
      .from('quotation_requests')
      .select(QUOTATION_SELECT)
      .eq('id', id)
      .single();
    if (error) { throw error.message; }
    return data as unknown as QuotationRequest;
  }

  saveQuotation(quotation: Quotation): Observable<any> {
    return from(this.doSaveQuotation(quotation));
  }

  private async doSaveQuotation(quotation: Quotation): Promise<any> {
    const { data, error } = await this.supabase.client
      .from('quotation_requests')
      .insert({
        customer_id: quotation.customer,
        payment_terms: quotation.payment_terms,
        remarks: quotation.remarks
      })
      .select()
      .single();
    if (error) { throw error.message; }
    return data;
  }
}
