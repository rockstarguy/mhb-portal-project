import { Injectable } from '@angular/core';
import { Payment } from '../models/payment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) {}

  // Fetch payments and extract the "results" array
  getPayments(): Observable<Payment[]> {
    return this.http.get<{ results: Payment[] }>(`${environment.apiUrl}/payments/`).pipe(
      map(response => response.results) // Extract the array from the response
    );
  }

  // Update payment details
  updatePayment(paymentId: number, updatedData: any): Observable<Payment> {
    return this.http.put<Payment>(`${environment.apiUrl}/payments/${paymentId}/`, updatedData);
  }

}
