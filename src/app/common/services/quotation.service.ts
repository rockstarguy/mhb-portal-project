import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QuotationRequest } from '../models/quotation';
import { environment } from '../../../environments/environment';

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


@Injectable({
  providedIn: 'root'
})
export class QuotationService {

  constructor(private http: HttpClient) {}

  // getAllQuotations(): Observable<> {
  //   return this.http.get<any[]>(`${environment.apiUrl}/quotation-requests/`); // Replace with the actual API endpoint
  // }

  getAllQuotations(page): Observable<PaginatedResponse<QuotationRequest>> {
    if (Number(page) > 1 ) {
      return this.http.get<PaginatedResponse<QuotationRequest>>(`${environment.apiUrl}/quotation-requests/?page=${page}`);
    } else {
      return this.http.get<PaginatedResponse<QuotationRequest>>(`${environment.apiUrl}/quotation-requests/`);
    }
  }
  
  createQuotationRequest(quotationRequest: QuotationRequest): Observable<any> {
    return this.http.post(`${environment.apiUrl}/quotation-requests/`, quotationRequest);
  }

  /// Get quotation
  getQuotation(id: number) {
    return this.http.get<QuotationRequest[]>(`${environment.apiUrl}/quotation-requests/${id}/`);
  }

  saveQuotation(quotation: Quotation): Observable<any> {
    return this.http.post(`${environment.apiUrl}/quotation-requests/`, quotation);
  }

}
