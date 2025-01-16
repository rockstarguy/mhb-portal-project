import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Product } from '../models/product';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class LowStockInventoryService {

  constructor(private http: HttpClient) { }

  // getLowStockProducts() {
  //     return this.http.get<Product[]>(`${environment.apiUrl}/low-stock-products/`);
  // }

  // Fetch products with pagination
  getProducts(page: number): Observable<any> {
    // return this.http.get<any>(`${environment.apiUrl}?page=${page}`);

    if (Number(page) > 1 ) {
      return this.http.get<any>(`${environment.apiUrl}/low-stock-products/?page=${page}`);
    } else {
      return this.http.get<any>(`${environment.apiUrl}/low-stock-products/`);
    }

  }

  // Delete a product
  deleteProduct(productId: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/${productId}`);
  }

}
