import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product } from '../models/product';

// interface Product {
//   id: number;
//   product_code: string;
//   name: string;
//   description: string;
//   stock_quantity: number;
// }

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class CustomerProductService {

  constructor(private http: HttpClient) {}

  getProducts(searchQuery: string = '', page: number): Observable<any> {
    // let url = `${environment.apiUrl}?page=${page}`;
    let url = `${environment.apiUrl}/customer/products/`

    console.log("page is: ", page)

    if (searchQuery) {
      url += `?search=${searchQuery}`;
      return this.http.get<any>(url);
    } else if (Number(page) > 1 ) {
      return this.http.get<any>(`${url}?page=${page}`);
    } else {
      return this.http.get<any>(`${environment.apiUrl}/customer/products/`);
    }

  }
}
