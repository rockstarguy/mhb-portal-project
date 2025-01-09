import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Product } from '../models/product';
import { Observable } from 'rxjs/internal/Observable';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  // getProductList() {
  //     return this.http.get<Product[]>(`${environment.apiUrl}/products/list/`);
  // }

  getProductList(): Observable<PaginatedResponse<Product>> {
    return this.http.get<PaginatedResponse<Product>>(`${environment.apiUrl}/products/list/`);
  }
  
}