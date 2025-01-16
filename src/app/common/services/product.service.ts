import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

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

  // getProductList(): Observable<PaginatedResponse<Product>> {
  //   return this.http.get<PaginatedResponse<Product>>(`${environment.apiUrl}/products/list/`);
  // }

  // getProductList(page: number = 0, size: number = 10): Observable<PaginatedResponse<Product>> {

  //   const params = new HttpParams()
  //     .set('page', page.toString())
  //     .set('size', size.toString());
  
  //   return this.http.get<PaginatedResponse<Product>>('/products/list/', { params });
  // }
  
  getProductList(page): Observable<PaginatedResponse<Product>> {
    if (Number(page) > 1 ) {
      return this.http.get<PaginatedResponse<Product>>(`${environment.apiUrl}/products/list/?page=${page}`);
    } else {
      return this.http.get<PaginatedResponse<Product>>(`${environment.apiUrl}/products/list/`);
    }
  }
  
  updateProduct(productId: number, productData: Product): Observable<Product> {
    return this.http.put<Product>(`${environment.apiUrl}/products/list/${productId}/`, productData);
  }

  createProduct(productData: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/products/list/`, productData);
  }

  // Function to fetch suppliers
  getSuppliers(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/suppliers/`);
  }

  // Function to fetch categories
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/categories/`);
  }

  // Function to fetch suppliers
  getUnitsOfMeasure(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/units-of-measure/`);
  }
  
}