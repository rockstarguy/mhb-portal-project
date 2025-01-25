import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(private http: HttpClient) {}

  // Get all customers
  getCustomers(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/customer/`);
  }

  // Get a single customer by ID
  getCustomer(id: number): Observable<any> {
    return this.http.get(`${environment.apiUrl}/customer/${id}/`);
  }
  
}